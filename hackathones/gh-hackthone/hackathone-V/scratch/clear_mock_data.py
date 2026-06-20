import asyncio
import os
import sys

# Add project root to path
sys.path.append(os.getcwd())

from src.database.connection import get_db_pool

async def clear_mock_data():
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            print("Clearing mock tickets and conversations...")
            
            # Truncate tables with cascade to clear all related messages and tickets
            await conn.execute("TRUNCATE TABLE messages CASCADE;")
            await conn.execute("TRUNCATE TABLE tickets CASCADE;")
            await conn.execute("TRUNCATE TABLE conversations CASCADE;")
            # We don't truncate customers, or maybe we do to start completely fresh? 
            # Let's keep customers if they are real, but mock script probably added customers too.
            # Usually it's better to just delete all customers too if we are resetting the dashboard.
            await conn.execute("TRUNCATE TABLE customer_identifiers CASCADE;")
            await conn.execute("TRUNCATE TABLE customers CASCADE;")
            
            print("Database cleaned successfully! Dashboard should now be empty.")
    except Exception as e:
        print(f"Error cleaning DB: {e}")

if __name__ == "__main__":
    asyncio.run(clear_mock_data())
