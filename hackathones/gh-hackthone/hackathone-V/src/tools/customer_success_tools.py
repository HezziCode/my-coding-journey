import logging
import uuid
from typing import Optional, Annotated
from enum import Enum
from pydantic import BaseModel
from agents import function_tool, RunContextWrapper
from src.database.connection import get_db_pool

logger = logging.getLogger(__name__)

class Channel(str, Enum):
    EMAIL = "email"
    WHATSAPP = "whatsapp"
    WEB_FORM = "web_form"

# --- Structured Response Model ---

class SupportResponse(BaseModel):
    """Structured response from the Customer Success Agent."""
    status: str # 'resolved', 'escalated', 'pending', 'error'
    message: str
    ticket_id: Optional[str] = None
    next_steps: Optional[str] = None

# --- Helper: Get or Create Customer ---

async def get_or_create_customer(conn, identifier: str, channel: Channel):
    """Resolve a raw identifier (email/phone) to a Nexus UUID."""
    logger.info(f"🔍 GET_OR_CREATE: identifier={identifier} ({type(identifier)})")
    identifier = str(identifier)
    # Step 1: Search in main customers table
    customer_id = await conn.fetchval("""
        SELECT id FROM customers 
        WHERE email = LOWER($1) OR phone = $1
    """, identifier)
    
    # Step 2: If not found, search in identifiers table
    if not customer_id:
        customer_id = await conn.fetchval("""
            SELECT customer_id FROM customer_identifiers 
            WHERE identifier_value = $1
        """, identifier)
    
    # Step 3: If still not found, create new customer and link identifier
    if not customer_id:
        email = identifier.lower() if "@" in identifier else None
        phone = identifier if not email else None
        
        # Create a new identity node
        customer_id = await conn.fetchval("""
            INSERT INTO customers (email, phone, name) 
            VALUES ($1, $2, $3) 
            RETURNING id
        """, email, phone, identifier.split("@")[0])
        
        # Add to identifiers table (using ON CONFLICT just in case)
        await conn.execute("""
            INSERT INTO customer_identifiers (customer_id, identifier_type, identifier_value)
            VALUES ($1, $2, $3)
            ON CONFLICT (identifier_type, identifier_value) DO NOTHING
        """, customer_id, "email" if email else "phone", identifier)
        
    return customer_id

# --- Direct Database Operations (for API use) ---

async def create_ticket_direct(
    customer_id: str,
    issue: str,
    priority: str = "medium",
    category: Optional[str] = "general",
    channel: Channel = Channel.WEB_FORM,
    metadata: Optional[dict] = None
) -> tuple[str, str]:
    """Create a support ticket and its associated conversation. Returns (ticket_id, conversation_id)."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        # Step 1: Resolve raw ID to Nexus UUID
        nexus_uuid = await get_or_create_customer(conn, customer_id, channel)

        import json
        # Step 2: Create a conversation
        conversation_id = await conn.fetchval("""
            INSERT INTO conversations (customer_id, initial_channel, status, metadata)
            VALUES (CAST($1 AS UUID), $2, 'active', CAST($3 AS JSONB))
            RETURNING id
        """, nexus_uuid, channel.value, json.dumps(metadata or {}))

        # Step 3: Create the ticket
        ticket_id = await conn.fetchval("""
            INSERT INTO tickets (customer_id, conversation_id, category, priority, status, source_channel)
            VALUES (CAST($1 AS UUID), CAST($2 AS UUID), $3, $4, 'open', $5)
            RETURNING id
        """, nexus_uuid, conversation_id, category, priority, channel.value)

        return str(ticket_id), str(conversation_id)

async def log_message_direct(
    conversation_id: uuid.UUID,
    content: str,
    role: str,
    direction: str,
    channel: Channel = Channel.WEB_FORM
):
    """Log an inbound or outbound message directly to the database."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        await conn.execute("""
            INSERT INTO messages (conversation_id, channel, direction, role, content, delivery_status)
            VALUES ($1, $2, $3, $4, $5, 'sent')
        """, conversation_id, channel.value, direction, role, content)

@function_tool
async def search_knowledge_base(
    query: Annotated[str, "The technical search query for the Nexus platform docs"],
    max_results: int = 5
) -> str:
    """Search product documentation for relevant information."""
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            results = await conn.fetch("""
                SELECT title, content, 
                       ts_rank_cd(to_tsvector('english', title || ' ' || content), websearch_to_tsquery('english', $1)) as rank
                FROM knowledge_base
                WHERE to_tsvector('english', title || ' ' || content) @@ websearch_to_tsquery('english', $1)
                   OR title ILIKE '%' || $1 || '%'
                   OR content ILIKE '%' || $1 || '%'
                ORDER BY rank DESC
                LIMIT $2

            """, query, max_results)
            
            if not results:
                return "AI: No relevant documentation found. Suggest escalating if critical."
            
            return "\n\n---\n\n".join([f"### {r['title']}\n{r['content'][:800]}" for r in results])
    except Exception as e:
        logger.error(f"KB Search Error: {e}")
        return "Nexus KB Node unreachable."

@function_tool
async def create_ticket(
    ctx: RunContextWrapper,
    customer_id: Annotated[str, "The customer email or phone number"],
    issue: Annotated[str, "Description of the problem"],
    priority: Annotated[str, "low, medium, or high"] = "medium",
    category: Annotated[Optional[str], "billing, technical, or general"] = "general",
    channel: Optional[Channel] = None
) -> str:
    """Create a support ticket. This tool handles customer identification automatically."""
    target_channel = channel or ctx.context.get("channel", Channel.WEB_FORM)
    if isinstance(target_channel, str):
        target_channel = Channel(target_channel)
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            # Step 1: Resolve raw ID to Nexus UUID
            nexus_uuid = await get_or_create_customer(conn, customer_id, channel)
            
            # Step 2: Create the ticket
            ticket_id = await conn.fetchval("""
                INSERT INTO tickets (customer_id, category, priority, status, source_channel)
                VALUES ($1, $2, $3, 'open', $4)
                RETURNING id
            """, nexus_uuid, category, priority, channel.value)
            
            return f"Ticket Created! ID: {ticket_id}. Nexus identifier resolved: {nexus_uuid}."
    except Exception as e:
        logger.error(f"Ticket Tool Error: {e}")
        return f"CRITICAL: Failed to generate ticket. System error: {e}"

@function_tool
async def get_customer_history(
    ctx: RunContextWrapper,
    customer_id: Annotated[str, "The customer email or phone number"]
) -> str:
    """Get history across all channels for this customer."""
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            nexus_uuid = await conn.fetchval("SELECT id FROM customers WHERE email = LOWER($1) OR phone = $1", customer_id)
            if not nexus_uuid: return "Identity not found. Fresh incoming signal."
            
            history = await conn.fetch("""
                SELECT initial_channel, started_at, status FROM conversations
                WHERE customer_id = $1 ORDER BY started_at DESC LIMIT 3
            """, nexus_uuid)
            
            if not history: return "No past interactions recorded for this UUID."
            return "\n".join([f"- {h['started_at'].date()}: {h['initial_channel']} ({h['status']})" for h in history])
    except Exception as e:
        return f"History node error: {e}"

async def log_message_direct(
    conversation_id: uuid.UUID,
    content: str,
    role: str = "customer",
    direction: str = "inbound",
    channel: Channel = Channel.WEB_FORM
):
    """Log a message to the database for tracking."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        await conn.execute("""
            INSERT INTO messages (conversation_id, channel, direction, role, content)
            VALUES ($1, $2, $3, $4, $5)
        """, conversation_id, channel.value, direction, role, content)

@function_tool
async def escalate_to_human(
    ctx: RunContextWrapper,
    ticket_id: Annotated[str, "The valid UUID ticket identifier"],
    reason: Annotated[str, "Reason for escalation"],
    urgency: str = "normal"
) -> str:
    """Escalate to a human agent."""
    if hasattr(ctx.context, "tool_executed"):
        ctx.context.tool_executed = True
        
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            await conn.execute("UPDATE tickets SET status = 'escalated' WHERE id = $1", uuid.UUID(ticket_id))
            
            # Notify the customer
            target_channel = ctx.context.get("channel", Channel.WEB_FORM)
            if isinstance(target_channel, str):
                target_channel = Channel(target_channel)
                
            auto_msg = "Your inquiry has been escalated to a human agent. They will review the details and reach out to you shortly."
            await send_response_backend(ticket_id, auto_msg, target_channel)
            
            return f"OK. Tier 2 alerted for Ticket {ticket_id}. Reason: {reason}"
    except Exception as e:
        return f"Escalation failed: {e}"


async def send_response_backend(
    ticket_id: str,
    message: str,
    channel: Channel = Channel.WEB_FORM
) -> str:
    """Internal logic for sending a response, shared by tool and manual fallback."""
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            # Get ticket, customer, and conversation info (including metadata)
            ticket = await conn.fetchrow("""
                SELECT t.id, t.conversation_id, t.source_channel,
                       c.email, c.phone,
                       conv.metadata as conv_metadata
                FROM tickets t
                JOIN customers c ON c.id = t.customer_id
                JOIN conversations conv ON conv.id = t.conversation_id
                WHERE t.id = $1
            """, uuid.UUID(ticket_id))

            if not ticket:
                return f"ERROR: Ticket {ticket_id} not found."

            # Format message for channel
            formatted = _format_for_channel(message, channel)

            # Log the outbound message to conversations
            if ticket["conversation_id"]:
                await conn.execute("""
                    INSERT INTO messages (conversation_id, channel, direction, role, content, delivery_status)
                    VALUES ($1, $2, 'outbound', 'agent', $3, 'sent')
                """, ticket["conversation_id"], channel.value, formatted)

            # Get conversation metadata safely (handle double-encoding)
            conv_metadata = ticket["conv_metadata"]
            import json
            while isinstance(conv_metadata, str):
                try:
                    parsed = json.loads(conv_metadata)
                    if parsed == conv_metadata: # Prevent infinite loop if string is just "string"
                        break
                    conv_metadata = parsed
                except:
                    conv_metadata = {}
                    break
            
            if conv_metadata is None:
                conv_metadata = {}

            # Dispatch via the correct channel
            if channel == Channel.WHATSAPP and ticket["phone"]:
                from src.channels.whatsapp import WhatsAppNode
                phone_number = ticket["phone"]
                if not phone_number.startswith("whatsapp:"):
                    phone_number = f"whatsapp:{phone_number}"
                
                await WhatsAppNode.send_notification(
                    phone=phone_number,
                    body=formatted
                )
                return f"✅ WhatsApp reply sent to {phone_number} for Ticket {ticket_id}"

            elif channel == Channel.EMAIL and ticket["email"]:
                # Fetch thread_id from conversation metadata
                thread_id = conv_metadata.get("thread_id")
                if thread_id:
                    from src.channels.gmail import GmailNode
                    gmail = GmailNode()
                    await gmail.send_reply(
                        to_email=ticket["email"],
                        body=formatted,
                        thread_id=thread_id
                    )
                    return f"✅ Email response sent to {ticket['email']} for Ticket {ticket_id}"
                else:
                    logger.warning(f"⚠️ Missing thread_id for Email response to {ticket['email']}")
                    return f"✅ Email response logged (but not sent - missing thread_id) for Ticket {ticket_id}"

            else:
                # Web form - response is stored in DB, frontend polls for it
                logger.info(f"🌐 Web response stored for Ticket {ticket_id}")
                return f"✅ Web response stored for Ticket {ticket_id}. Customer can view at /support/{ticket_id}"

    except Exception as e:
        logger.error(f"send_response failed: {e}")
        return f"ERROR sending response: {e}"

@function_tool
async def send_response(
    ctx: RunContextWrapper,
    ticket_id: Annotated[str, "The ticket UUID to respond to"],
    message: Annotated[str, "The response message to send to the customer"],
    channel: Optional[Channel] = None
) -> str:
    """Send a response to the customer via their channel.

    Use this as the FINAL step in every interaction.
    The message will be automatically formatted for the channel:
    - WhatsApp: concise, under 300 chars, emoji-friendly
    - Email: formal with greeting and signature
    - Web Form: professional and informative

    ALWAYS call this tool after resolving the customer's issue.
    """
    if hasattr(ctx.context, "tool_executed"):
        ctx.context.tool_executed = True
        
    # Auto-detect channel from context if not explicitly provided
    target_channel = channel or ctx.context.get("channel", Channel.WEB_FORM)
    if isinstance(target_channel, str):
        target_channel = Channel(target_channel)

    return await send_response_backend(ticket_id, message, target_channel)


def _format_for_channel(message: str, channel: Channel) -> str:
    """Format message appropriately for the target channel."""
    if channel == Channel.WHATSAPP:
        # Keep concise for WhatsApp (under 300 chars preferred)
        if len(message) > 1500:
            message = message[:1497] + "..."
        return f"{message}\n\n📱 Reply for more help or type 'human' for live support."

    elif channel == Channel.EMAIL:
        return f"""Dear Customer,

Thank you for reaching out to HezziCode Support.

{message}

If you have any further questions, please don't hesitate to reply.

Best regards,
HezziCode AI Support Team
---
This response was generated by our AI assistant.
For complex issues, you can request human support."""

    else:  # web_form
        return f"""{message}

---
Need more help? Visit our support portal to submit another inquiry."""

