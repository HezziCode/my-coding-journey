import logging
import uuid
import asyncio

from fastapi import APIRouter, BackgroundTasks, Request
from src.lib.messaging import KafkaMessagingService, TOPIC_INCOMING_TICKETS

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/webhooks", tags=["Webhooks"])

# ---------------------------------------------------------------------------
# Web Support Form (Nexus Portal)
# ---------------------------------------------------------------------------

@router.post("/support-form")
async def support_form_webhook(payload: dict, background_tasks: BackgroundTasks):
    """Handle submissions from the Nexus Cloud Support Portal."""
    from src.tools.customer_success_tools import create_ticket_direct, log_message_direct, Channel
    import uuid

    customer_email = payload.get("email", "Unknown")
    message = payload.get("message", "")
    priority = payload.get("priority", "medium")
    category = payload.get("category", "general")

    logger.info("📨 Incoming support form submission from %s", customer_email)

    try:
        # Step 1: Create ticket and conversation synchronously
        ticket_id, conversation_id = await create_ticket_direct(
            customer_id=customer_email,
            issue=message,
            priority=priority,
            category=category,
            channel=Channel.WEB_FORM
        )
        logger.info(f"✅ Ticket created: {ticket_id} | Conv: {conversation_id}")

        # Step 2: Log the initial customer message
        await log_message_direct(
            conversation_id=uuid.UUID(conversation_id),
            content=message,
            role="customer",
            direction="inbound"
        )
        
        # Step 3: Unified Dispatch (Local Mode for Hackathon - No Docker)
        event_payload = {
            "channel": "web_form",
            "customer_email": customer_email,
            "content": message,
            "ticket_id": ticket_id,
            "session_id": conversation_id
        }
        
        # We run AI processing in background to return 200 OK immediately to UI
        background_tasks.add_task(dispatch_ticket_event, event_payload)
        logger.info(f"🚀 Local AI Dispatch queued for {customer_email}")

        return {
            "ok": True,
            "ticket_id": ticket_id,
            "message": "Transmission received. Nexus AI is analyzing your payload.",
            "tracking_url": f"/support/{ticket_id}"
        }
    except Exception as e:
        logger.error(f"Failed to create ticket: {e}")
        from fastapi import HTTPException
        raise HTTPException(status_code=500, detail=f"Database connection failed: {e}")

async def dispatch_ticket_event(payload: dict):
    """Local-first AI processing. Bypasses Kafka/Docker."""
    from src.workers.message_processor import process_message
    
    ticket_id = payload.get("ticket_id")
    logger.info(f"⚡ [START] Background AI Processing for Ticket: {ticket_id}")
    
    try:
        # Import asyncio locally just in case of weird scope issues on Windows reload
        import asyncio
        await process_message(payload)
        logger.info(f"✅ [SUCCESS] AI processing complete for {ticket_id}")
    except Exception as e:
        logger.error(f"🚨 [ERROR] Background AI failed for {ticket_id}: {e}")

# ---------------------------------------------------------------------------
# Slack, GitHub, WhatsApp, Gmail Webhooks (Simplified/Unchanged)
# ---------------------------------------------------------------------------

@router.post("/slack")
async def slack_webhook(payload: dict, background_tasks: BackgroundTasks):
    return {"ok": True}

@router.post("/github")
async def github_webhook(payload: dict, background_tasks: BackgroundTasks):
    return {"ok": True}

@router.post("/whatsapp")
async def whatsapp_webhook(request: Request, background_tasks: BackgroundTasks):
    from src.channels.whatsapp import WhatsAppNode
    form_data = await request.form()
    return await WhatsAppNode.process_inbound(dict(form_data), background_tasks)

@router.post("/gmail")
async def gmail_webhook(request: Request, background_tasks: BackgroundTasks):
    return {"status": "accepted"}
