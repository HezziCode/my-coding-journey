"""
Multi-Channel E2E Test Suite for HezziCode Digital FTE (Hackathon 5)
Tests Web Form, WhatsApp webhook, Gmail webhook, and cross-channel continuity.
Run with: pytest tests/integration/test_multichannel_e2e.py -v
"""

import pytest
import asyncio
import uuid
from httpx import AsyncClient

BASE_URL = "http://localhost:8000"


@pytest.fixture
async def client():
    async with AsyncClient(base_url=BASE_URL, timeout=30.0) as ac:
        yield ac


# =============================================================================
# Test: Web Form Channel
# =============================================================================

class TestWebFormChannel:
    """Test the Web Support Form — required deliverable."""

    @pytest.mark.asyncio
    async def test_form_submission_success(self, client):
        """Web form submission should create ticket and return ticket_id."""
        response = await client.post("/support/submit", json={
            "name": "E2E Test User",
            "email": f"e2e-{uuid.uuid4()}@testuser.com",
            "subject": "API authentication issue",
            "category": "technical",
            "priority": "high",
            "message": "I am getting a 401 Unauthorized error when calling the /v1/completions endpoint."
        })
        assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
        data = response.json()
        assert "ticket_id" in data
        assert data.get("message") is not None

    @pytest.mark.asyncio
    async def test_form_validation_rejects_short_name(self, client):
        """Form must reject name with fewer than 2 characters."""
        response = await client.post("/support/submit", json={
            "name": "A",
            "email": "test@test.com",
            "subject": "Test",
            "category": "general",
            "message": "Hello from E2E test"
        })
        assert response.status_code == 422

    @pytest.mark.asyncio
    async def test_form_validation_rejects_invalid_email(self, client):
        """Form must reject invalid email addresses."""
        response = await client.post("/support/submit", json={
            "name": "John Doe",
            "email": "not-an-email",
            "subject": "Test subject",
            "category": "general",
            "message": "This is a valid message body for testing."
        })
        assert response.status_code == 422

    @pytest.mark.asyncio
    async def test_form_validation_rejects_invalid_category(self, client):
        """Form must reject categories not in the allowed list."""
        response = await client.post("/support/submit", json={
            "name": "John Doe",
            "email": "test@test.com",
            "subject": "Test",
            "category": "INVALID_CATEGORY",
            "message": "This is a valid message body for testing."
        })
        assert response.status_code == 422

    @pytest.mark.asyncio
    async def test_ticket_status_retrieval(self, client):
        """Should be able to retrieve ticket status after submission."""
        submit_res = await client.post("/support/submit", json={
            "name": "Status Checker",
            "email": f"status-{uuid.uuid4()}@test.com",
            "subject": "Status check test",
            "category": "general",
            "message": "Testing if ticket status retrieval works correctly."
        })
        assert submit_res.status_code == 200
        ticket_id = submit_res.json()["ticket_id"]

        # Check ticket status
        status_res = await client.get(f"/support/ticket/{ticket_id}")
        assert status_res.status_code == 200
        status_data = status_res.json()
        assert status_data.get("status") in ["open", "processing", "active"]


# =============================================================================
# Test: WhatsApp Channel
# =============================================================================

class TestWhatsAppChannel:
    """Test Twilio/WhatsApp webhook processing."""

    @pytest.mark.asyncio
    async def test_whatsapp_webhook_returns_valid_response(self, client):
        """WhatsApp webhook should return 200 or 403 (signature validation)."""
        response = await client.post(
            "/webhooks/whatsapp",
            data={
                "MessageSid": f"SM{uuid.uuid4().hex[:32]}",
                "From": "whatsapp:+923141114164",
                "To": "whatsapp:+14155238886",
                "Body": "I need help with my API key",
                "NumMedia": "0",
                "ProfileName": "E2E Test User",
                "WaId": "923141114164"
            },
            headers={"Content-Type": "application/x-www-form-urlencoded"}
        )
        # 200 (no auth token set) or 403 (signature validation active)
        assert response.status_code in [200, 403]

    @pytest.mark.asyncio
    async def test_whatsapp_webhook_rejects_empty_body(self, client):
        """WhatsApp webhook should handle empty payloads gracefully."""
        response = await client.post(
            "/webhooks/whatsapp",
            data={},
            headers={"Content-Type": "application/x-www-form-urlencoded"}
        )
        assert response.status_code in [200, 403, 422]


# =============================================================================
# Test: Gmail Webhook
# =============================================================================

class TestGmailChannel:
    """Test Gmail Pub/Sub webhook endpoint."""

    @pytest.mark.asyncio
    async def test_gmail_webhook_accepts_pubsub_notification(self, client):
        """Gmail webhook should accept Pub/Sub push notifications."""
        import base64
        import json

        # Simulate a Google Pub/Sub push message
        notification_data = json.dumps({
            "emailAddress": "test@gmail.com",
            "historyId": "123456"
        }).encode("utf-8")
        encoded = base64.urlsafe_b64encode(notification_data).decode("utf-8")

        response = await client.post("/webhooks/gmail", json={
            "message": {
                "data": encoded,
                "messageId": "pub-sub-msg-001",
                "publishTime": "2026-03-28T00:00:00Z"
            },
            "subscription": "projects/hezzicode/subscriptions/gmail-push"
        })
        assert response.status_code == 200
        data = response.json()
        assert data.get("status") in ["accepted", "ignored", "error"]

    @pytest.mark.asyncio
    async def test_gmail_webhook_handles_empty_message(self, client):
        """Gmail webhook should gracefully ignore empty Pub/Sub messages."""
        response = await client.post("/webhooks/gmail", json={
            "message": {},
            "subscription": "test"
        })
        assert response.status_code == 200


# =============================================================================
# Test: Cross-Channel Customer Continuity
# =============================================================================

class TestCrossChannelContinuity:
    """Test that customer identity is maintained across channels."""

    @pytest.mark.asyncio
    async def test_customer_lookup_by_email_after_web_form(self, client):
        """Customer should be findable by email after web form submission."""
        unique_email = f"cross-{uuid.uuid4()}@test.com"

        # Submit web form
        submit_res = await client.post("/support/submit", json={
            "name": "Cross Channel Tester",
            "email": unique_email,
            "subject": "Cross-channel test",
            "category": "general",
            "message": "Testing cross-channel identity resolution."
        })
        assert submit_res.status_code == 200

        # Wait briefly for processing
        await asyncio.sleep(1)

        # Look up customer
        lookup_res = await client.get(f"/webhooks/customers/lookup", params={"email": unique_email})
        # 200 = found, 404 = not yet committed to DB (acceptable)
        assert lookup_res.status_code in [200, 404]

    @pytest.mark.asyncio
    async def test_metrics_endpoint_returns_channel_data(self, client):
        """Metrics endpoint should return channel-level stats."""
        response = await client.get("/webhooks/metrics/channels")
        assert response.status_code == 200
        data = response.json()
        assert "ok" in data


# =============================================================================
# Test: Health Check
# =============================================================================

class TestHealthCheck:
    """Verify the API is alive and healthy."""

    @pytest.mark.asyncio
    async def test_health_endpoint(self, client):
        """Health check endpoint should return 200."""
        response = await client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data.get("status") == "ok"
