"""MCP (Model Context Protocol) client for connecting Digital FTE to external tools.

Provides standardized connectivity to MCP servers — the "USB-C for AI".
Each MCP server exposes tools with standardized schemas that the agent can invoke.
"""

from __future__ import annotations

import logging
from typing import Any

import httpx

from src.config import settings

logger = logging.getLogger(__name__)


class MCPClient:
    """Lightweight MCP client that communicates with MCP servers over HTTP/SSE.

    In the Agent Factory architecture, MCP provides the "With-What" layer —
    connecting the Digital FTE to databases, APIs, and enterprise systems.
    """

    def __init__(self, server_url: str, server_name: str = "mcp-server"):
        self.server_url = server_url.rstrip("/")
        self.server_name = server_name
        self._http = httpx.AsyncClient(timeout=30.0)

    async def list_tools(self) -> list[dict[str, Any]]:
        """Discover available tools from the MCP server."""
        try:
            resp = await self._http.post(
                f"{self.server_url}/rpc",
                json={"jsonrpc": "2.0", "method": "tools/list", "id": 1},
            )
            resp.raise_for_status()
            data = resp.json()
            tools = data.get("result", {}).get("tools", [])
            logger.info("MCP %s: discovered %d tools", self.server_name, len(tools))
            return tools
        except Exception as exc:
            logger.error("MCP %s: tool discovery failed — %s", self.server_name, exc)
            return []

    async def call_tool(self, tool_name: str, arguments: dict[str, Any]) -> Any:
        """Invoke a tool on the MCP server."""
        try:
            resp = await self._http.post(
                f"{self.server_url}/rpc",
                json={
                    "jsonrpc": "2.0",
                    "method": "tools/call",
                    "params": {"name": tool_name, "arguments": arguments},
                    "id": 2,
                },
            )
            resp.raise_for_status()
            data = resp.json()
            return data.get("result")
        except Exception as exc:
            logger.error("MCP %s: tool call '%s' failed — %s", self.server_name, tool_name, exc)
            raise

    async def close(self):
        """Close the underlying HTTP client."""
        await self._http.aclose()


# ---------------------------------------------------------------------------
# Pre-configured MCP clients for common integrations
# ---------------------------------------------------------------------------

def get_web_search_mcp() -> MCPClient:
    """Web Search MCP — Tavily API for real-time internet search."""
    return MCPClient(
        server_url=settings.get("MCP_WEB_SEARCH_URL", "http://localhost:3001"),
        server_name="web-search",
    )


def get_slack_mcp() -> MCPClient:
    """Slack MCP — team communication and status updates."""
    return MCPClient(
        server_url=settings.get("MCP_SLACK_URL", "http://localhost:3002"),
        server_name="slack",
    )


def get_github_mcp() -> MCPClient:
    """GitHub MCP — PRs, issues, code search, actions."""
    return MCPClient(
        server_url=settings.get("MCP_GITHUB_URL", "http://localhost:3003"),
        server_name="github",
    )
