import asyncio, os, sys
sys.path.append(os.getcwd())
from src.database.connection import get_db_pool

async def main():
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        await conn.execute(
            """INSERT INTO knowledge_base (title, content) VALUES ($1, $2) ON CONFLICT (title) DO NOTHING""",
            "What services do you provide?",
            "We automate customer support across WhatsApp, Gmail, and a web‑form. The AI replies instantly 24/7, creates tickets, and you can monitor everything in a unified admin dashboard."
        )
        print("DONE: Added KB Article: What services do you provide?")

if __name__ == "__main__":
    asyncio.run(main())
