import asyncio
import os
import sys

# Add project root to path
sys.path.append(os.getcwd())

from src.database.connection import get_db_pool

async def main():
    pool = await get_db_pool()
    
    articles = [
        {
            "title": "Nexus Digital FTE Overview",
            "content": (
                "Nexus provides autonomous AI Digital Full-Time Employees (FTEs) that handle customer support "
                "24/7 across Gmail, WhatsApp, and Web portals. Our Digital FTEs manage ticket intake, answer "
                "product questions using your knowledge base, track conversations with full cross-channel memory, "
                "analyze sentiment, and escalate complex issues to humans when needed. "
                "This reduces support costs dramatically while maintaining high customer satisfaction."
            )
        },
        {
            "title": "How to Reset Your Password",
            "content": (
                "To reset your password in the Nexus platform:\n\n"
                "1. Go to the login page and click 'Forgot Password'.\n"
                "2. Enter your registered email address.\n"
                "3. Check your inbox (and spam folder) for the reset link from support@nexus.ai.\n"
                "4. Click the link and create a new strong password (minimum 12 characters with letters, numbers, and symbols).\n\n"
                "If you don't receive the email within 5 minutes, contact support via your ticket or WhatsApp."
            )
        },
        {
            "title": "Setting Up Multi-Channel Support for Your Digital FTE",
            "content": (
                "Your Nexus Digital FTE supports three intake channels out of the box:\n\n"
                "- **Email (Gmail)**: Connect via Gmail API + Pub/Sub for real-time notifications.\n"
                "- **WhatsApp**: Use Twilio WhatsApp Sandbox or Business API for conversational support.\n"
                "- **Web Form**: Embed our standalone React support form component for website visitors.\n\n"
                "All channels feed into a unified Kafka stream, are stored in PostgreSQL with full history, "
                "and the agent maintains conversation continuity regardless of channel switches."
            )
        },
        {
            "title": "Understanding Ticket Statuses and Escalation",
            "content": (
                "Ticket statuses in the Nexus system:\n"
                "- **Open**: New ticket awaiting processing.\n"
                "- **In Progress**: AI FTE is actively handling it.\n"
                "- **Resolved**: Issue closed after successful response.\n"
                "- **Escalated**: Handed off to human support (triggers: pricing, refunds, legal, low sentiment, or explicit request).\n\n"
                "The AI agent automatically creates a ticket on every inbound message and decides escalation based on predefined rules and sentiment analysis."
            )
        },
        {
            "title": "How Cross-Channel Conversation Memory Works",
            "content": (
                "The Nexus Customer Success FTE uses a unified customer identifier (primarily email, with phone fallback for WhatsApp). "
                "All interactions are stored in the conversations and messages tables linked by customer_id. "
                "This means a customer can start on the web form, continue on WhatsApp, and finish via email — "
                "the agent always sees the complete history and responds with context."
            )
        },
        {
            "title": "Common Features of Nexus Digital FTE",
            "content": (
                "Key capabilities of your AI Customer Success FTE:\n"
                "- 24/7 availability with sub-3-second processing time.\n"
                "- Semantic search over your product documentation using pgvector embeddings.\n"
                "- Channel-aware response formatting (formal for email, concise for WhatsApp).\n"
                "- Real-time sentiment tracking and reporting.\n"
                "- Automatic ticket creation and metrics logging.\n"
                "- Safe escalation to human agents when appropriate."
            )
        },
        {
            "title": "Troubleshooting Web Form Submission Issues",
            "content": (
                "If your support form submission fails:\n"
                "1. Ensure all required fields (Name, Email, Subject, Message) are filled correctly.\n"
                "2. Check that the message is at least 10 characters long.\n"
                "3. Verify your email address format is valid.\n"
                "4. Try refreshing the page or using a different browser.\n\n"
                "After successful submission, you will receive a Ticket ID and confirmation. You can check status later via the same form or email."
            )
        },
        {
            "title": "Our Services Summary",
            "content": "We automate customer support across WhatsApp, Gmail, and a web‑form. The AI replies instantly 24/7, creates tickets, and you can monitor everything in a unified admin dashboard."
        },

    ]

    async with pool.acquire() as conn:
        for article in articles:
            await conn.execute(
                """
                INSERT INTO knowledge_base (title, content)
                VALUES ($1, $2)
                ON CONFLICT (title) DO NOTHING
                """,
                article["title"],
                article["content"]
            )
            print(f"DONE: Added KB Article: {article['title']}")

    print("\nSUCCESS: Knowledge base seeding completed!")

if __name__ == "__main__":
    asyncio.run(main())
