"""
Load Test for HezziCode Digital FTE (Hackathon 5)
Simulates concurrent multi-channel traffic to validate 24/7 readiness.

Run with:
    locust -f tests/load_test.py --host=http://localhost:8000 --users 50 --spawn-rate 5 --run-time 60s

Requirements:
    pip install locust
"""

from locust import HttpUser, task, between
import random
import uuid

CATEGORIES = ["general", "technical", "billing", "feedback", "bug_report"]
PRIORITIES = ["low", "medium", "high"]

SAMPLE_MESSAGES = [
    "I am unable to authenticate with the API. Getting a 401 error.",
    "How do I reset my API key? I accidentally exposed it.",
    "The dashboard is loading very slowly. Is there a known issue?",
    "I need help understanding the rate limits for the enterprise plan.",
    "My webhook is not receiving events even though I configured it correctly.",
    "Can you explain how cross-channel memory works in HezziCode?",
    "I am getting a 502 Bad Gateway on the /v1/completions endpoint.",
    "How do I integrate HezziCode support into my existing WhatsApp flow?",
    "The knowledge base search is returning irrelevant results.",
    "Where can I find the documentation for the ticket management API?",
]


class WebFormUser(HttpUser):
    """
    Simulates a customer submitting a support request via the Web Form.
    This is the most common channel — weighted highest.
    """
    wait_time = between(2, 8)
    weight = 5

    @task(3)
    def submit_support_form(self):
        """Submit a support request via the web form."""
        self.client.post("/support/submit", json={
            "name": f"Load Test User {random.randint(1, 10000)}",
            "email": f"loadtest-{uuid.uuid4()}@test.com",
            "subject": random.choice([
                "API authentication issue",
                "Dashboard performance problem",
                "Webhook configuration help",
                "Knowledge base query",
            ]),
            "category": random.choice(CATEGORIES),
            "priority": random.choice(PRIORITIES),
            "message": random.choice(SAMPLE_MESSAGES),
        }, name="/support/submit")

    @task(1)
    def check_ticket_status(self):
        """Check a (random) ticket status — simulates customer follow-up."""
        fake_ticket_id = str(uuid.uuid4())
        self.client.get(
            f"/support/ticket/{fake_ticket_id}",
            name="/support/ticket/[id]"
        )


class WhatsAppSimulationUser(HttpUser):
    """
    Simulates incoming WhatsApp messages via Twilio webhook.
    Medium weight — second most common channel.
    """
    wait_time = between(5, 15)
    weight = 3

    @task
    def simulate_whatsapp_message(self):
        """Send a simulated WhatsApp incoming message."""
        self.client.post(
            "/webhooks/whatsapp",
            data={
                "MessageSid": f"SM{uuid.uuid4().hex[:32]}",
                "From": f"whatsapp:+1{random.randint(2000000000, 9999999999)}",
                "To": "whatsapp:+14155238886",
                "Body": random.choice(SAMPLE_MESSAGES[:5]),  # Shorter messages
                "NumMedia": "0",
                "ProfileName": f"WA User {random.randint(1, 1000)}",
            },
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            name="/webhooks/whatsapp"
        )


class MonitoringUser(HttpUser):
    """
    Simulates an ops engineer checking system health and metrics.
    Low weight — background monitoring.
    """
    wait_time = between(10, 30)
    weight = 1

    @task(2)
    def check_health(self):
        self.client.get("/health", name="/health")

    @task(1)
    def check_channel_metrics(self):
        self.client.get("/webhooks/metrics/channels", name="/webhooks/metrics/channels")

    @task(1)
    def lookup_customer(self):
        self.client.get(
            "/webhooks/customers/lookup",
            params={"email": f"loadtest-{random.randint(1, 100)}@test.com"},
            name="/webhooks/customers/lookup"
        )
