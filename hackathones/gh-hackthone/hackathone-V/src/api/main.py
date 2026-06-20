"""FastAPI application with Dapr Workflow runtime lifecycle."""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from src.api.routes import a2a, webhooks, workflows, tickets, admin, users
from src.config import settings

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Dapr Workflow runtime lifecycle
# ---------------------------------------------------------------------------


import asyncio
from src.channels.gmail import GmailNode

async def gmail_polling_loop():
    """Background task to poll Gmail for new tickets every 60 seconds."""
    logger.info("🕵️ Gmail Polling Loop task spawned.")
    gmail = None
    
    while True:
        try:
            logger.info("🔍 Checking Gmail for unread messages...")
            if gmail is None:
                gmail = GmailNode()
            
            await gmail.poll_inbox()
            logger.info("✅ Gmail check complete. Sleeping for 120s.")
        except Exception as e:
            logger.error(f"❌ Gmail polling error: {e}")
            # Reset node on error to re-auth if needed
            gmail = None
            
        await asyncio.sleep(120)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan for local-first (No-Docker) operations."""
    logger.info("🚀 Starting Nexus Customer Success FTE in Local-Only Mode...")
    
    # Start Gmail polling in the background
    import asyncio
    polling_task = asyncio.create_task(gmail_polling_loop())
    
    yield
    
    # Cancel polling on shutdown
    polling_task.cancel()
    
    # Close database connection pool cleanly
    from src.database.connection import close_db_pool
    await close_db_pool()
    
    logger.info("👋 Nexus Customer Success FTE shutting down.")


# ---------------------------------------------------------------------------
# FastAPI app
# ---------------------------------------------------------------------------

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Nexus Customer Success Digital FTE — autonomous multi-channel support agent",
    lifespan=lifespan,
)

CORS_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure CORS headers are present even on HTTP errors (e.g. 404)
@app.exception_handler(404)
async def not_found_handler(request: Request, exc):
    return JSONResponse(
        status_code=404,
        content={"detail": "Not Found"},
        headers={"Access-Control-Allow-Origin": request.headers.get("origin", "*")},
    )

@app.exception_handler(405)
async def method_not_allowed_handler(request: Request, exc):
    return JSONResponse(
        status_code=405,
        content={"detail": "Method Not Allowed"},
        headers={"Access-Control-Allow-Origin": request.headers.get("origin", "*")},
    )

app.include_router(tickets.router, prefix="/api")
app.include_router(workflows.router, prefix="/api")
app.include_router(a2a.router, prefix="/api")
app.include_router(webhooks.router, prefix="/api")
app.include_router(admin.router, prefix="/api")
app.include_router(users.router, prefix="/api")
