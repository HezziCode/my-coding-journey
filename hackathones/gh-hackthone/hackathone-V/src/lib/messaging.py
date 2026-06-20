import json
import logging
from typing import Any, Dict, Optional
from aiokafka import AIOKafkaProducer
from src.config import settings

logger = logging.getLogger(__name__)

class KafkaMessagingService:
    """Centralized service for producing Kafka messages."""
    
    _producer: Optional[AIOKafkaProducer] = None

    @classmethod
    async def get_producer(cls) -> AIOKafkaProducer:
        """Singleton pattern for the Kafka producer."""
        if cls._producer is None:
            logger.info(f"🔌 Initializing Kafka Producer on {settings.kafka_broker}...")
            
            # FAST PORT CHECK (prevents AioKafka from hanging the event loop if down)
            import socket
            host, port = settings.kafka_broker.split(":")
            try:
                with socket.create_connection((host, int(port)), timeout=0.5):
                    pass
            except OSError:
                logger.warning(f"⚠️ Kafka broker unreachable at {settings.kafka_broker}. Running in degraded synchronous-only mode.")
                return None
                
            try:
                cls._producer = AIOKafkaProducer(
                    bootstrap_servers=settings.kafka_broker,
                    value_serializer=lambda v: json.dumps(v).encode("utf-8"),
                    retry_backoff_ms=200,
                    request_timeout_ms=500
                )
                # Attempt to start with a short timeout
                import asyncio
                await asyncio.wait_for(cls._producer.start(), timeout=2.0)
                logger.info("✅ Kafka Producer started.")
            except Exception as e:
                logger.warning(f"⚠️ Kafka unavailable: {e}. Running in degraded synchronous-only mode.")
                if cls._producer:
                    try:
                        await cls._producer.stop()
                    except:
                        pass
                cls._producer = None
        return cls._producer

    @classmethod
    async def stop_producer(cls):
        """Clean shutdown of the producer."""
        if cls._producer:
            await cls._producer.stop()
            cls._producer = None
            logger.info("🛑 Kafka Producer stopped.")

    @classmethod
    async def publish_message(cls, topic: str, message: Dict[str, Any]):
        """Publish a message to a specific topic."""
        try:
            producer = await cls.get_producer()
            if producer is None:
                logger.debug(f"⏭️ Skipping Kafka publish to {topic} (Producer not available)")
                return
                
            await producer.send_and_wait(topic, message)
            logger.debug(f"📤 Message published to {topic}")
        except Exception as e:
            logger.error(f"❌ Failed to publish to Kafka topic {topic}: {e}")
            # In a real system, you might want to raise here or use a fallback
            # For now, we log and allow the application to continue (fail-soft)

# Global Topics
TOPIC_INCOMING_TICKETS = "fte.tickets.incoming"
TOPIC_METRICS = "fte.metrics"
TOPIC_ESCALATIONS = "fte.escalations"
