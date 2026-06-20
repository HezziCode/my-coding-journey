"""Rate limiting middleware for FastAPI — protects Digital FTE endpoints."""

from __future__ import annotations

import time
import logging
from collections import defaultdict
from typing import Callable

from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Simple in-memory sliding-window rate limiter.

    Parameters
    ----------
    requests_per_minute : int
        Maximum allowed requests per minute per client IP.
    """

    def __init__(self, app, requests_per_minute: int = 60):
        super().__init__(app)
        self.rpm = requests_per_minute
        self._hits: dict[str, list[float]] = defaultdict(list)

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        # Skip health/ready endpoints
        if request.url.path in ("/health", "/ready"):
            return await call_next(request)

        client_ip = request.client.host if request.client else "unknown"
        now = time.time()
        window_start = now - 60.0

        # Prune old entries
        self._hits[client_ip] = [
            t for t in self._hits[client_ip] if t > window_start
        ]

        if len(self._hits[client_ip]) >= self.rpm:
            logger.warning("Rate limit exceeded for %s", client_ip)
            return JSONResponse(
                status_code=429,
                content={
                    "error": "rate_limit_exceeded",
                    "message": f"Maximum {self.rpm} requests per minute exceeded",
                    "retry_after_seconds": 60,
                },
            )

        self._hits[client_ip].append(now)
        response = await call_next(request)

        # Add rate limit headers
        remaining = self.rpm - len(self._hits[client_ip])
        response.headers["X-RateLimit-Limit"] = str(self.rpm)
        response.headers["X-RateLimit-Remaining"] = str(max(remaining, 0))

        return response
