"""
Customer Success Agent Hooks
Observability and lifecycle events for the support agent.
Follows pattern from: Learning-Open-AI-Agent-SDK/Agent-Hooks & Run-Hooks
"""
import logging
from typing import Any
from agents import AgentHooks, RunHooks, RunContextWrapper, TContext, Agent, Tool

logger = logging.getLogger(__name__)


class SupportAgentHooks(AgentHooks):
    """
    Per-agent lifecycle hooks.
    Fires for the specific agent these are attached to.
    Pattern: Learning-Open-AI-Agent-SDK/Agent-Hooks/agent_hooks.py
    """

    async def on_start(self, ctx: RunContextWrapper[TContext], agent: Agent) -> None:
        """Called when THIS agent starts processing."""
        context = ctx.context if ctx.context else {}
        ticket_id = context.get("ticket_id", "N/A") if isinstance(context, dict) else getattr(context, "ticket_id", "N/A")
        channel = context.get("channel", "unknown") if isinstance(context, dict) else getattr(context, "channel", "unknown")
        logger.info(f"🟢 Agent [{agent.name}] started | ticket={ticket_id} | channel={channel}")

    async def on_end(self, ctx: RunContextWrapper[TContext], agent: Agent, output: Any) -> None:
        """Called when THIS agent finishes."""
        context = ctx.context if ctx.context else {}
        ticket_id = context.get("ticket_id", "N/A") if isinstance(context, dict) else getattr(context, "ticket_id", "N/A")
        logger.info(f"🏁 Agent [{agent.name}] finished | ticket={ticket_id} | output_type={type(output).__name__}")

    async def on_tool_start(self, ctx: RunContextWrapper[TContext], agent: Agent, tool: Tool) -> None:
        """Called just before a tool executes."""
        logger.info(f"🔧 Tool [{tool.name}] starting on agent [{agent.name}]")

    async def on_tool_end(self, ctx: RunContextWrapper[TContext], agent: Agent, tool: Tool, result: str) -> None:
        """Called after a tool executes."""
        preview = str(result)[:80].replace("\n", " ") if result else "None"
        logger.info(f"✅ Tool [{tool.name}] done | result preview: {preview}")

    async def on_handoff(self, ctx: RunContextWrapper[TContext], agent: Agent, source: Agent) -> None:
        """Called when a handoff occurs to this agent."""
        logger.info(f"🔀 Handoff: [{source.name}] → [{agent.name}]")


class SupportRunHooks(RunHooks):
    """
    Run-level hooks — monitor the ENTIRE workflow across all agents.
    Pattern: Learning-Open-AI-Agent-SDK/Run-Hooks/run_hooks.py
    """

    async def on_agent_start(self, ctx: RunContextWrapper[TContext], agent: Agent) -> None:
        """Called every time any agent in the run starts."""
        logger.info(f"🚀 RunHook: Agent [{agent.name}] started")

    async def on_agent_end(self, ctx: RunContextWrapper[TContext], agent: Agent, output: Any) -> None:
        """Called every time any agent in the run completes."""
        logger.info(f"🎯 RunHook: Agent [{agent.name}] completed")

    async def on_handoff(self, context: RunContextWrapper[TContext], from_agent: Agent, to_agent: Agent) -> None:
        """Called when any agent hands off to another. Note: 'context' keyword arg required by SDK."""
        logger.info(f"🔀 RunHook: Handoff [{from_agent.name}] → [{to_agent.name}]")

    async def on_tool_start(self, ctx: RunContextWrapper[TContext], agent: Agent, tool: Tool) -> None:
        """Called before any tool in the run starts."""
        logger.info(f"🔧 RunHook: Tool [{tool.name}] starting")

    async def on_tool_end(self, ctx: RunContextWrapper[TContext], agent: Agent, tool: Tool, result: str) -> None:
        """Called after any tool in the run completes."""
        logger.info(f"✅ RunHook: Tool [{tool.name}] completed")
