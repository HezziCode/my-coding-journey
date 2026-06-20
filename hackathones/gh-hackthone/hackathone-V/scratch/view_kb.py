import asyncio
import os
import sys

# Add project root to path
sys.path.append(os.getcwd())

from src.database.connection import get_db_pool

async def main():
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        rows = await conn.fetch("SELECT title, content FROM knowledge_base")
        for row in rows:
            print(f"TITLE: {row['title']}")
            print(f"CONTENT: {row['content'][:100]}...")
            print("-" * 20)

if __name__ == "__main__":
    asyncio.run(main())
