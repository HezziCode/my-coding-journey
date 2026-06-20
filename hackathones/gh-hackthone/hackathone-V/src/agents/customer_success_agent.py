"""
Customer Success FTE — Core Agent
Production-grade support agent using OpenAI Agents SDK.

Patterns used (from Learning-Open-AI-Agent-SDK):
- Context Management  : typed Pydantic context object passed to Runner
- AgentHooks          : per-agent lifecycle callbacks (hooks.py)
- RunHooks            : run-level observability (hooks.py)
- @input_guardrail    : blocks invalid queries before agent sees them (guardrails.py)
- Dynamic Instructions: async function for channel-aware system prompt
- LitellmModel        : model routing via LiteLLM (supports OpenAI/Gemini/Anthropic)
"""
import logging
import os
import uuid
import asyncio
import litellm

from typing import Optional
from pydantic import BaseModel
from agents import Agent, Runner, RunContextWrapper, set_default_openai_key, RunConfig
from agents.extensions.models.litellm_model import LitellmModel

from src.config import settings
from src.tools.customer_success_tools import (
    search_knowledge_base,
    create_ticket,
    get_customer_history,
    escalate_to_human,
    send_response,
    send_response_backend,
    SupportResponse,
    Channel,
    _format_for_channel,
    log_message_direct,
)
from src.agents.hooks import SupportAgentHooks, SupportRunHooks
from src.agents.guardrails import support_input_guardrail

logger = logging.getLogger(__name__)

# ─── Disable LiteLLM telemetry to prevent 400 errors and hangs ──────────────
litellm.success_callback = []
litellm.failure_callback = []
litellm.set_verbose = False

# ─── Configure OpenAI API key ────────────────────────────────────────────────
if settings.openai_api_key:
    set_default_openai_key(settings.openai_api_key)
elif os.environ.get("OPENAI_API_KEY"):
    set_default_openai_key(os.environ.get("OPENAI_API_KEY"))


# ─── Typed Context Object ─────────────────────────────────────────────────────
# Pattern: Learning-Open-AI-Agent-SDK/Context-Management/user_data_type_using_pydantic.py
# Using a Pydantic model so tools can access ctx.context.channel (not ctx.context["channel"])

class SupportContext(BaseModel):
    """Typed context passed to the agent and all its tools via RunContextWrapper."""
    channel: str = "web_form"
    customer_id: str = "unknown"
    session_id: Optional[str] = None
    ticket_id: Optional[str] = None
    tool_executed: bool = False

    class Config:
        # Allow extra fields in case additional context is passed
        extra = "allow"


# ─── Dynamic Instructions ─────────────────────────────────────────────────────
# Pattern: Learning-Open-AI-Agent-SDK/Context-Management/dynamic_instruction.py
# The function receives typed context via RunContextWrapper[SupportContext]
# Note: Can be sync or async — we use async since we may add DB lookups later

def get_customer_success_instructions(
    ctx: RunContextWrapper[SupportContext],
    agent: Agent[SupportContext],
) -> str:
    """Build system prompt dynamically based on channel and ticket state."""
    
    # Access typed context fields directly via attribute (ctx.context.channel)
    # NOT dict style (ctx.context["channel"]) — Pydantic objects use dot notation
    channel = ctx.context.channel
    customer_id = ctx.context.customer_id
    existing_ticket_id = ctx.context.ticket_id

    instruct = f"""You are a Customer Success agent for HezziNexus (Omnichannel Support FTE).

## 📊 Your Role
Provide 24/7 high-quality support across Email, WhatsApp, and Web Form.
Resolve technical and general inquiries autonomously.
Current session: Customer={customer_id} | Channel={channel}

## 📡 Channel Awareness (Active Channel: {channel})
Adapt your tone and length to the channel:
- **email**: Detailed, professional, include greeting + signature.
- **whatsapp**: Very concise (under 300 chars preferred), friendly, can use emojis.
- **web_form**: Clear, direct, semi-formal, include next steps.

## 🔄 Required Tool Workflow
"""
    if existing_ticket_id:
        instruct += f"""**A ticket already exists** (ID: {existing_ticket_id}).
1. ❌ DO NOT call `create_ticket` — ticket already created.
2. ✅ Call `get_customer_history` to understand this customer.
3. ✅ Call `search_knowledge_base` using ONLY 1-2 concise KEYWORDS (e.g. "services"). Do NOT pass the whole user sentence!
4. ✅ Call `send_response` with ticket_id="{existing_ticket_id}" as your FINAL step.
"""
    else:
        instruct += """1. ✅ Call `create_ticket` FIRST to register the inquiry.
2. ✅ Call `get_customer_history` to check past interactions.
3. ✅ Call `search_knowledge_base` using ONLY 1-2 concise KEYWORDS (e.g. "services", "reset password"). Do NOT pass the whole user sentence!
4. ✅ Call `send_response` with the new ticket_id as your FINAL step.
"""


    instruct += """
## ⚖️ Hard Constraints
- **NEVER** quote pricing or discuss refunds → escalate.
- **ALWAYS** provide a helpful text response for the customer.
- **ALWAYS** call `send_response` or `escalate_to_human` as your FINAL action.
- **NEVER** respond in plain text only; always use a tool for the final message.

## 🚨 Escalation Triggers (call `escalate_to_human`)
1. Customer mentions legal action, lawyers, or "sue."
2. Customer asks about pricing, refunds, or billing disputes.
3. You cannot find the answer after 2 `search_knowledge_base` attempts.
4. Customer explicitly asks for a human agent.
5. Customer's tone is extremely angry (screaming, profanity).

## 📝 Output Rules
- You must ALWAYS provide a clear response in the `message` argument of `send_response`.
- If you find the answer: Call `send_response`.
- If you CANNOT find the answer: Call `escalate_to_human`.
- NEVER just stop without calling one of these two tools.
"""
    return instruct


# ─── Agent Definition ─────────────────────────────────────────────────────────
# Pattern: Learning-Open-AI-Agent-SDK/Context-Management/agent.py
# Uses Agent[SupportContext] generic — ensures type safety for context across tools

customer_success_agent = Agent[SupportContext](
    name="HezziNexus Support FTE",
    # LitellmModel allows swapping between OpenAI, Gemini, Anthropic via .env
    model=LitellmModel(model=settings.agentic_model),
    # Dynamic instructions: callable receives typed RunContextWrapper[SupportContext]
    instructions=get_customer_success_instructions,
    tools=[
        search_knowledge_base,
        create_ticket,
        get_customer_history,
        escalate_to_human,
        send_response,
    ],
    # Input guardrail disabled — was false-positive blocking compliments/greetings
    # Can re-enable later with better tuning: input_guardrails=[support_input_guardrail],
    output_type=SupportResponse,
    # Per-agent lifecycle hooks for observability
    hooks=SupportAgentHooks(),
)


# ─── Runner Function ──────────────────────────────────────────────────────────

async def run_support_session(
    message_text: str,
    channel: str,
    customer_id: str,
    session_id: Optional[str] = None,
    ticket_id: Optional[str] = None,
):
    """
    Execute a full support session using the OpenAI Agents SDK Runner.

    - Passes a typed SupportContext (not a raw dict) per SDK best practices.
    - Attaches SupportRunHooks for run-level observability.
    - Wraps execution in asyncio.wait_for to prevent indefinite hangs.
    - On failure, writes an escalation fallback message directly to the DB.
    """
    logger.info(f"📨 Incoming [{channel}] from {customer_id} | ticket={ticket_id}")

    # Build typed context object
    # Pattern: Learning-Open-AI-Agent-SDK/Context-Management/user_data_type_using_pydantic.py
    context = SupportContext(
        channel=channel,
        customer_id=customer_id,
        session_id=session_id,
        ticket_id=ticket_id,
    )

    # RunConfig for run-level settings
    # Pattern: Learning-Open-AI-Agent-SDK/Golobal-Agent-Runner-level-Configuration
    run_config = RunConfig(
        tracing_disabled=True,  # Disable built-in tracing to avoid 400 errors
    )

    try:
        logger.info(f"🔍 Runner Analysis: {dir(Runner)}")
        logger.info(f"🧠 AI Session starting | model={settings.agentic_model} | ticket={ticket_id}")

        result = await asyncio.wait_for(
            Runner.run(
                # Pattern: Learning-Open-AI-Agent-SDK/Context-Management/agent.py
                # Uses starting_agent= and input= keyword args, context= is typed SupportContext
                starting_agent=customer_success_agent,
                input=[{"role": "user", "content": message_text}],
                # Typed context object — NOT raw dict
                context=context,
                # Run-level hooks for observability across all agents/tools
                hooks=SupportRunHooks(),
                run_config=run_config,
            ),
            timeout=120.0,
        )

        logger.info(f"✨ AI Session completed | ticket={ticket_id}")

        # ─── Post-Process Result (BUG FIX) ───
        try:
            # Check for messages in 'new_items' (OpenAI Agents SDK pattern)
            msgs = getattr(result, "new_items", [])
            
            # If no response tool was called, we MUST ensure the customer gets a message
            if not support_ctx.tool_executed:
                logger.info(f"🤖 Agent skipped terminal tools. Extracting final message...")
                
                msg_to_send = None
                # Priority 1: Structured final_output
                if result.final_output and isinstance(result.final_output, SupportResponse):
                    msg_to_send = result.final_output.message
                
                # Priority 2: Last assistant text
                if not msg_to_send and msgs:
                    for msg in reversed(msgs):
                        if type(msg).__name__ == "Message" and getattr(msg, "role", None) == "assistant":
                            content = getattr(msg, "content", None)
                            if content and isinstance(content, str) and len(content) > 10:
                                msg_to_send = content
                                break
                
                # Final Fallback
                if not msg_to_send:
                    msg_to_send = "I've analyzed your request. I'll have a human agent review this and get back to you shortly."
                
                # Dispatch
                from src.tools.customer_success_tools import send_response_backend, Channel
                await send_response_backend(
                    ticket_id=ticket_id,
                    message=msg_to_send,
                    channel=Channel(channel)
                )
            else:
                logger.info(f"✅ Agent successfully used tools {tool_calls_detected}. Skipping manual log.")
        except Exception as tool_err:
            logger.warning(f"⚠️ Error checking tool calls/logging: {tool_err}")

        # --- UPDATE TICKET STATUS (Independent block) ---
        try:
            if ticket_id and hasattr(result, "final_output") and result.final_output:
                new_status = getattr(result.final_output, "status", None)
                if new_status and new_status.lower() != "open":
                    from src.database.connection import get_db_pool
                    pool = await get_db_pool()
                    async with pool.acquire() as conn:
                        await conn.execute(
                            "UPDATE tickets SET status = $1 WHERE id = $2",
                            new_status.lower(), uuid.UUID(ticket_id)
                        )
                        logger.info(f"✅ Ticket {ticket_id} status updated to {new_status}")
        except Exception as status_err:
            logger.warning(f"⚠️ Error updating ticket status: {status_err}")
            
        return result

    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        logger.error(
            f"🚨 Agent execution failed | ticket={ticket_id} | error={e}\n{error_details}"
        )
        await _write_fallback_to_db(ticket_id, channel)
        raise Exception(f"AI Core Failure: {e}")


async def _write_fallback_to_db(ticket_id: Optional[str], channel: str) -> None:
    """
    Write an escalation message directly to DB when the agent fails.
    Ensures the UI stops spinning and customer sees a human-escalation message.
    """
    if not ticket_id:
        return

    try:
        from src.database.connection import get_db_pool

        fallback_msg = (
            "Apologies, our AI system is currently experiencing technical difficulties. "
            "Your request has been escalated to our human support team, "
            "who will get back to you shortly."
        )

        channel_enum = channel if isinstance(channel, Channel) else Channel(channel)
        formatted = _format_for_channel(fallback_msg, channel_enum)

        pool = await get_db_pool()
        async with pool.acquire() as conn:
            conv_id = await conn.fetchval(
                "SELECT conversation_id FROM tickets WHERE id = $1",
                uuid.UUID(ticket_id),
            )
            if conv_id:
                await conn.execute(
                    """
                    INSERT INTO messages (conversation_id, channel, direction, role, content, delivery_status)
                    VALUES ($1, $2, 'outbound', 'agent', $3, 'sent')
                    """,
                    conv_id,
                    channel_enum.value,
                    formatted,
                )
                await conn.execute(
                    "UPDATE tickets SET status = 'escalated' WHERE id = $1",
                    uuid.UUID(ticket_id),
                )
                logger.info(f"✅ Fallback message written | ticket={ticket_id}")
    except Exception as db_err:
        logger.error(f"❌ Failed to write fallback message: {db_err}")
