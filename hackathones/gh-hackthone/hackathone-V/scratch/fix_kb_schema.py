import asyncio
import os
import sys

# Add project root to path
sys.path.append(os.getcwd())

from src.database.connection import get_db_pool

async def main():
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        try:
            # First, delete duplicates if any exist (keeping the first one)
            await conn.execute("""
                DELETE FROM knowledge_base
                WHERE id IN (
                    SELECT id FROM (
                        SELECT id, ROW_NUMBER() OVER (PARTITION BY title ORDER BY id) as row_num
                        FROM knowledge_base
                    ) t
                    WHERE t.row_num > 1
                )
            """)
            
            # Now add the unique constraint
            await conn.execute("ALTER TABLE knowledge_base ADD CONSTRAINT unique_title UNIQUE (title)")
            print("DONE: Unique constraint added to knowledge_base(title)")
        except Exception as e:
            if "already exists" in str(e):
                print("INFO: Unique constraint already exists.")
            else:
                print(f"ERROR: {e}")

if __name__ == "__main__":
    asyncio.run(main())
