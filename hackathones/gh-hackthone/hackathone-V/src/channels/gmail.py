import os
import base64
import logging
from typing import List, Dict, Any
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from google.auth.transport.requests import Request
from googleapiclient.discovery import build
from src.agents import run_support_session

logger = logging.getLogger(__name__)

# Scopes required for Nexus Support Node
SCOPES = ['https://www.googleapis.com/auth/gmail.modify']

class GmailNode:
    """The Gmail intake node for the Customer Success FTE."""
    
    def __init__(self, token_path: str = 'token.json'):
        self.token_path = token_path
        self.creds = self._authenticate()
        self.service = build('gmail', 'v1', credentials=self.creds)

    def _authenticate(self):
        """Standard Google Oauth2 flow."""
        creds = None
        try:
            if os.path.exists(self.token_path):
                creds = Credentials.from_authorized_user_file(self.token_path, SCOPES)
            
            if not creds or not creds.valid:
                if creds and creds.expired and creds.refresh_token:
                    creds.refresh(Request())
                else:
                    if not os.path.exists('credentials.json'):
                        logger.warning("⚠️ Gmail Node: credentials.json missing. Gmail integration inactive.")
                        return None
                    flow = InstalledAppFlow.from_client_secrets_file('credentials.json', SCOPES)
                    creds = flow.run_local_server(port=0, open_browser=False)
                
                with open(self.token_path, 'w') as token:
                    token.write(creds.to_json())
        except Exception as e:
            logger.error(f"Gmail Auth Failure: {e}")
            return None
        return creds

    async def poll_inbox(self):
        """Poll the 'UNREAD' inbox for new customer transmissions."""
        if not self.creds: 
            return

        try:
            # ONLY fetch unread messages from the whitelisted tester
            tester_email = "yesshuzaifa@gmail.com"
            query = f"is:unread from:{tester_email}"
            
            results = self.service.users().messages().list(userId='me', q=query).execute()
            messages = results.get('messages', [])
            
            if not messages:
                logger.debug("Gmail Node: Zero unread packets found.")
                return

            for msg in messages:
                message_id = msg['id']
                full_msg = self.service.users().messages().get(userId='me', id=message_id).execute()
                
                # Extract snippet and sender
                payload = full_msg.get('snippet', '')
                headers = full_msg.get('payload', {}).get('headers', [])
                sender_email = next((h['value'] for h in headers if h['name'] == 'From'), 'Unknown')
                thread_id = full_msg.get('threadId')
                
                logger.info(f"Incoming Nexus Packet via Gmail: {sender_email}")
                
                # Step 0: Extract clean email if needed (e.g. "Name <email@site.com>")
                import re
                match = re.search(r'[\w\.-]+@[\w\.-]+', sender_email)
                clean_email = match.group(0) if match else sender_email

                # --- SAFETY FILTER: ONLY PROCESS TESTER EMAILS ---
                allowed_senders = [
                    "muhammadhuzaifa200t@gmail.com", 
                    "yesshuzaifa@gmail.com",
                    "mk26408527@gmail.com"
                ]
                
                if clean_email.lower() not in [e.lower() for e in allowed_senders]:
                    logger.info(f"🛡️ Ignoring message from {clean_email} (Not in Whitelist). Marking as Read.")
                    self.service.users().messages().batchModify(
                        userId='me',
                        body={'ids': [message_id], 'removeLabelIds': ['UNREAD']}
                    ).execute()
                    continue
                # ------------------------------------------------

                # Step 1: Create ticket in DB synchronously (for tracking)
                from src.tools.customer_success_tools import create_ticket_direct, log_message_direct, Channel
                import json
                ticket_id, conversation_id = await create_ticket_direct(
                    customer_id=clean_email,
                    issue=payload,
                    channel=Channel.EMAIL,
                    metadata=json.dumps({"thread_id": thread_id})
                )
                
                # Step 2: Log initial message
                import uuid
                await log_message_direct(
                    conversation_id=uuid.UUID(conversation_id),
                    content=payload,
                    role="customer",
                    direction="inbound",
                    channel=Channel.EMAIL
                )

                # Step 3: Publish to Kafka OR process directly (LOCAL-FIRST)
                ticket_payload = {
                    "channel": "email",
                    "customer_email": clean_email,
                    "content": payload,
                    "ticket_id": ticket_id,
                    "session_id": conversation_id,
                    "metadata": {
                        "thread_id": thread_id,
                        "message_id": message_id
                    }
                }

                try:
                    from src.lib.messaging import KafkaMessagingService, TOPIC_INCOMING_TICKETS
                    producer = await KafkaMessagingService.get_producer()
                    if producer:
                        await KafkaMessagingService.publish_message(TOPIC_INCOMING_TICKETS, ticket_payload)
                        logger.info(f"🚀 Email from {clean_email} offloaded to Kafka (Ticket: {ticket_id})")
                    else:
                        raise Exception("Kafka Unavailable")
                except:
                    # LOCAL-FIRST FALLBACK: Process directly if Kafka is down
                    logger.info(f"⚡ Kafka unavailable. Processing Gmail ticket sync-locally: {ticket_id}")
                    from src.workers.message_processor import process_message
                    import asyncio
                    asyncio.create_task(process_message(ticket_payload))
                
                # Mark as read
                self.service.users().messages().batchModify(
                    userId='me',
                    body={'ids': [message_id], 'removeLabelIds': ['UNREAD']}
                ).execute()
                
        except Exception as e:
            logger.error(f"Gmail Polling Failure: {e}")

    async def send_reply(self, to_email: str, body: str, thread_id: str):
        """Dispatch a response back through the Gmail SMTP node."""
        if not self.creds:
            logger.error("Gmail Node: Cannot send reply, authentication failed/inactive.")
            return

        from email.mime.text import MIMEText
        
        # In a real reply, we should set headers for threading
        message = MIMEText(body)
        message['to'] = to_email
        message['subject'] = "RE: HezziNexus Digital FTE Support Interaction"
        
        raw_msg = base64.urlsafe_b64encode(message.as_bytes()).decode()
        
        try:
            # We run this in a thread because the googleapiclient might block
            import asyncio
            loop = asyncio.get_event_loop()
            await loop.run_in_executor(None, lambda: self.service.users().messages().send(
                userId='me',
                body={'raw': raw_msg, 'threadId': thread_id}
            ).execute())
            logger.info(f"📨 Gmail reply dispatched to {to_email}")
        except Exception as e:
            logger.error(f"Gmail SMTP Dispatch Error: {e}")
