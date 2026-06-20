"""Computer Use helpers for Claude Agent SDK — GUI automation capabilities.

Provides utilities for the Claude Agent SDK Computer Use tool,
enabling Digital FTEs to interact with legacy GUIs, web applications,
and desktop software through screenshot → action loops.

This module runs INSIDE the Agent Sandbox (gVisor) for security isolation.
"""

from __future__ import annotations

import base64
import logging
from typing import Any

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Computer Use tool configuration
# ---------------------------------------------------------------------------

COMPUTER_USE_TOOL = {
    "type": "computer_20250124",
    "name": "computer",
    "display_width_px": 1920,
    "display_height_px": 1080,
    "display_number": 1,
}

BASH_TOOL = {
    "type": "bash_20250124",
    "name": "bash",
}

TEXT_EDITOR_TOOL = {
    "type": "text_editor_20250124",
    "name": "str_replace_editor",
}


def get_agentic_tools(
    enable_computer_use: bool = True,
    enable_bash: bool = True,
    enable_editor: bool = True,
) -> list[dict[str, Any]]:
    """Build the Claude Agent SDK tool configuration for a Digital FTE.

    Parameters
    ----------
    enable_computer_use : bool
        Enable GUI automation (screenshot, click, type, scroll).
    enable_bash : bool
        Enable shell command execution.
    enable_editor : bool
        Enable file editing via str_replace_editor.

    Returns
    -------
    list[dict]
        Tool definitions for ``anthropic.messages.create(tools=...)``.
    """
    tools: list[dict[str, Any]] = []

    if enable_computer_use:
        tools.append(COMPUTER_USE_TOOL)
    if enable_bash:
        tools.append(BASH_TOOL)
    if enable_editor:
        tools.append(TEXT_EDITOR_TOOL)

    logger.info(
        "Agentic tools configured: computer_use=%s bash=%s editor=%s",
        enable_computer_use,
        enable_bash,
        enable_editor,
    )
    return tools


# ---------------------------------------------------------------------------
# Screenshot helpers
# ---------------------------------------------------------------------------

def encode_screenshot(image_bytes: bytes) -> str:
    """Encode a screenshot to base64 for Claude Agent SDK."""
    return base64.standard_b64encode(image_bytes).decode("utf-8")


def build_screenshot_content(base64_image: str) -> dict[str, Any]:
    """Build a Claude-compatible image content block from a base64 screenshot."""
    return {
        "type": "image",
        "source": {
            "type": "base64",
            "media_type": "image/png",
            "data": base64_image,
        },
    }


# ---------------------------------------------------------------------------
# Tool result processors
# ---------------------------------------------------------------------------

def process_tool_result(tool_name: str, result: Any) -> dict[str, Any]:
    """Process a tool execution result into Claude-compatible format.

    Handles screenshots from Computer Use, stdout from bash,
    and file diffs from text_editor.
    """
    if tool_name == "computer" and isinstance(result, dict):
        # Computer Use returns screenshots
        if "screenshot" in result:
            return {
                "type": "tool_result",
                "content": [build_screenshot_content(result["screenshot"])],
                "artifact": {
                    "type": "screenshot",
                    "data": result["screenshot"],
                },
            }

    if tool_name == "bash" and isinstance(result, dict):
        stdout = result.get("stdout", "")
        stderr = result.get("stderr", "")
        return {
            "type": "tool_result",
            "content": f"stdout:\n{stdout}\nstderr:\n{stderr}",
        }

    # Default: return as string
    return {
        "type": "tool_result",
        "content": str(result),
    }
