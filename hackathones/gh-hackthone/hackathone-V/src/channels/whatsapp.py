import logging
from fastapi import BackgroundTasks
from twilio.rest import Client
from src.config import settings
from src.lib.messaging import KafkaMessagingService, TOPIC_INCOMING_TICKETS

logger = logging.getLogger(__name__)

client = Client(settings.twilio_account_sid, settings.twilio_auth_token)

class WhatsAppNode:
    """The WhatsApp intake node (powered by Twilio) for Nexus Cloud."""
    
    @staticmethod
    async def process_inbound(form_data: dict, background_tasks: BackgroundTasks):
        """Standard Webhook Handler for Twilio Inbound WhatsApp (Local-First)."""
        try:
            from src.tools.customer_success_tools import create_ticket_direct, log_message_direct, Channel
            from src.workers.message_processor import process_message
            import uuid

            sender_phone = form_data.get("From", "Unknown")
            payload = form_data.get("Body", "")
            
            logger.info(f"Incoming Nexus Packet via WhatsApp: {sender_phone}")
            print(f"DEBUG: Starting ticket creation for {sender_phone}...")
            
            # Step 1: Create ticket in DB synchronously
            ticket_id, conversation_id = await create_ticket_direct(
                customer_id=sender_phone,
                issue=payload,
                channel=Channel.WHATSAPP
            )
            print(f"DEBUG: Ticket created: {ticket_id}")
            
            # Step 2: Log initial message
            await log_message_direct(
                conversation_id=uuid.UUID(conversation_id),
                content=payload,
                role="customer",
                direction="inbound"
            )
            print(f"DEBUG: Message logged.")

            # Step 3: Trigger AI processing in background
            event_payload = {
                "channel": "whatsapp",
                "customer_phone": sender_phone,
                "content": payload,
                "ticket_id": ticket_id,
                "session_id": conversation_id
            }
            
            background_tasks.add_task(process_message, event_payload)
            logger.info(f"🚀 WhatsApp AI Dispatch queued for {sender_phone}")

        except Exception as e:
            logger.error(f"❌ Failed to process WhatsApp inbound: {e}")
            import traceback
            logger.error(traceback.format_exc())

        # Respond with TwiML acknowledgement 
        from twilio.twiml.messaging_response import MessagingResponse
        return str(MessagingResponse())

    @staticmethod
    async def _handle_agent_loop(phone: str, message: str):
        """Run the Agent session and dispatch WhatsApp response via Twilio API."""
        try:
            # Pass to Agent Runner
            result = await run_support_session(
                message_text=message,
                channel="whatsapp",
                customer_id=phone
            )
            
            # OpenAI Agent SDK result contains 'final_output' which is the SupportResponse model
            # and 'messages' which are the internal conversation turns.
            response_model = result.final_output
            
            # Log full result for debugging in terminal
            logger.info(f"🤖 AI Agent Internal Output: {response_model}")
            
            # Extract actual message text from the SupportResponse model
            response_text = response_model.message if hasattr(response_model, 'message') else str(response_model)
            
            # Send via Twilio client
            client.messages.create(
                from_=settings.twilio_whatsapp_number or "whatsapp:+14155238886",
                body=response_text,
                to=phone
            )
            
            logger.info(f"✅ WhatsApp Dispatch Successful: {phone}")
            
        except Exception as e:
            logger.error(f"❌ WhatsApp Agent Loop Failure: {e}")
            import traceback
            logger.error(traceback.format_exc())

    @staticmethod
    async def send_notification(phone: str, body: str):
        """Outbound proactive notification (Standard WhatsApp Template rules apply)."""
        try:
            client.messages.create(
                from_=settings.twilio_whatsapp_number or "whatsapp:+14155238886",
                body=body,
                to=phone
            )
        except Exception as e:
            logger.error(f"WhatsApp Proactive Notification Error: {e}")
