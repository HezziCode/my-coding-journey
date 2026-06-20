import asyncio
import os
import sys

# Add project root to path
sys.path.append(os.getcwd())

from src.database.connection import get_db_pool

async def main():
    pool = await get_db_pool()
    
    advanced_articles = [
        {
            "title": "The Digital FTE Paradigm: Beyond Chatbots",
            "content": (
                "The Nexus Digital FTE is not just a chatbot; it is an autonomous system that owns support functions. "
                "Unlike traditional tools that wait for prompts, a Digital FTE monitors queues 24/7, identifies "
                "customer needs, executes workflows, and verifies outcomes. It acts with the reliability of a human "
                "team member but with infinite scalability."
            )
        },
        {
            "title": "Semantic Search and Intent Recognition",
            "content": (
                "Nexus uses Natural Language Processing (NLP) and vector embeddings to perform semantic search. "
                "This means the agent understands the *intent* behind a customer's query. Even if a user doesn't "
                "use exact technical terms (e.g., saying 'I can't get in' instead of 'Authentication failure'), "
                "the Digital FTE retrieves the correct documentation and provides a contextually accurate answer."
            )
        },
        {
            "title": "Proactive Knowledge Gap Identification",
            "content": (
                "One of the advanced features of the Nexus AI is identifying 'Knowledge Gaps'. "
                "The system tracks queries that result in low-confidence answers or frequent escalations. "
                "It then flags these topics to the management team, highlighting areas where documentation "
                "needs to be improved or created, ensuring the 'single source of truth' is always evolving."
            )
        },
        {
            "title": "Time to Value (TTV) Optimization",
            "content": (
                "Nexus Digital FTEs significantly reduce 'Time to Value' for new customers by providing "
                "instant, 24/7 self-service resolutions. By eliminating wait times and providing interactive "
                "onboarding guidance through chat, customers achieve their goals faster, leading to higher "
                "retention rates and lower churn."
            )
        },
        {
            "title": "Autonomous Escalation Protocols",
            "content": (
                "When a query exceeds the AI’s confidence threshold or involves high-stakes topics like "
                "legal, refunds, or complex technical failures, the Digital FTE follows autonomous escalation "
                "protocols. It creates a comprehensive summary of the interaction history for the human agent, "
                "ensuring a seamless handoff without the customer having to repeat themselves."
            )
        }
    ]

    async with pool.acquire() as conn:
        for article in advanced_articles:
            await conn.execute(
                """
                INSERT INTO knowledge_base (title, content)
                VALUES ($1, $2)
                ON CONFLICT (title) DO NOTHING
                """,
                article["title"],
                article["content"]
            )
            print(f"DONE: Added Advanced KB Article: {article['title']}")

    print("\nSUCCESS: Advanced Knowledge Base seeding completed!")

if __name__ == "__main__":
    asyncio.run(main())
