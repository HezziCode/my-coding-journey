"""
Unified Message Processor Worker
Consumes incoming tickets from Kafka and runs the Customer Success Agent.
Handles all channels: Email, WhatsApp, Web Form.
"""

import asyncio
import logging
import json
import os
import uuid
from datetime import datetime

logger = logging.getLogger(__name__)

KAFKA_BOOTSTRAP_SERVERS = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "localhost:9092")
TOPIC_INCOMING = "fte.tickets.incoming"
TOPIC_METRICS = "fte.metrics"
TOPIC_ESCALATIONS = "fte.escalations"
TOPIC_DLQ = "fte.dlq"


async def process_message(message: dict):
    """
    Core handler: receive a unified ticket payload and run the AI agent.

    Expected message format:
    {
        "channel": "email" | "whatsapp" | "web_form" | "email_scan",
        "customer_email": "...",  (or customer_phone for WhatsApp)
        "customer_phone": "...",
        "content": "...",
        "ticket_id": "...",  (optional pre-created ticket)
        "session_id": "...", (optional pre-created conversation_id)
        "metadata": {}
    }
    """
    start_time = datetime.utcnow()
    channel = message.get("channel", "web_form")
    
    # Handle system-level polling triggers
    if channel == "email_scan":
        logger.info("📧 Triggering Gmail inbox poll...")
        try:
            from src.channels.gmail import GmailNode
            gmail = GmailNode()
            await gmail.poll_inbox()
            return {"status": "poll_complete"}
        except Exception as e:
            logger.error(f"❌ Gmail poll failed: {e}")
            return {"status": "error", "error": str(e)}

    customer_id = message.get("customer_email") or message.get("customer_phone", "unknown")
    content = message.get("content", "")
    ticket_id = message.get("ticket_id")
    session_id = message.get("session_id")

    logger.info(f"🔄 Processing [{channel}] ticket from {customer_id} | ticket_id={ticket_id}")

    try:
        from src.agents import run_support_session
        
        # Run agent logic
        result = await run_support_session(
            message_text=content,
            channel=channel,
            customer_id=customer_id,
            session_id=session_id,
            ticket_id=ticket_id
        )

        latency_ms = (datetime.utcnow() - start_time).total_seconds() * 1000
        logger.info(f"✅ Agent completed [{channel}] in {latency_ms:.0f}ms")

        # Publish metrics
        await _publish_metric({
            "event_type": "message_processed",
            "channel": channel,
            "latency_ms": latency_ms,
            "customer_id": customer_id,
            "ticket_id": ticket_id,
            "timestamp": datetime.utcnow().isoformat()
        })

        return result

    except Exception as e:
        logger.error(f"❌ Agent processing failed for [{channel}] {customer_id}: {e}")
        import traceback
        logger.error(traceback.format_exc())

        # Send to Dead Letter Queue
        await _publish_dlq({
            "original_message": message,
            "error": str(e),
            "timestamp": datetime.utcnow().isoformat()
        })


async def _publish_metric(data: dict):
    """Publish a metric event. Falls back gracefully if Kafka unavailable."""
    try:
        from src.lib.messaging import KafkaMessagingService, TOPIC_METRICS
        await asyncio.wait_for(
            KafkaMessagingService.publish_message(TOPIC_METRICS, data),
            timeout=1.0
        )
    except Exception as e:
        logger.debug(f"Kafka metric publish bypassed (Kafka Down): {e}")


async def _publish_dlq(data: dict):
    """Publish failed message to dead letter queue."""
    try:
        from src.lib.messaging import KafkaMessagingService
        await asyncio.wait_for(
            KafkaMessagingService.publish_message("fte.dlq", data),
            timeout=1.0
        )
    except Exception as e:
        logger.debug(f"Kafka DLQ publish bypassed (Kafka Down): {e}")


async def start_kafka_consumer():
    """
    Main Kafka consumer loop.
    Reads from 'fte.tickets.incoming' and dispatches to the agent.
    """
    try:
        from aiokafka import AIOKafkaConsumer
    except ImportError:
        logger.warning("⚠️ aiokafka not installed. Kafka consumer not started.")
        return

    logger.info(f"🚀 Starting Kafka consumer on {KAFKA_BOOTSTRAP_SERVERS}...")

    consumer = AIOKafkaConsumer(
        TOPIC_INCOMING,
        bootstrap_servers=KAFKA_BOOTSTRAP_SERVERS,
        group_id="fte-message-processor",
        value_deserializer=lambda v: json.loads(v.decode("utf-8")),
        auto_offset_reset="earliest"
    )

    await consumer.start()
    logger.info(f"✅ Kafka consumer listening on topic: {TOPIC_INCOMING}")

    try:
        async for msg in consumer:
            logger.info(f"📨 Received Kafka message from partition {msg.partition}")
            await process_message(msg.value)
    except Exception as e:
        logger.error(f"❌ Kafka consumer error: {e}")
    finally:
        await consumer.stop()
        logger.info("Kafka consumer stopped.")


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    asyncio.run(start_kafka_consumer())
