import asyncio
from src.database.connection import get_db_pool

async def test():
    try:
        print("Getting pool...")
        pool = await get_db_pool()
        print("Acquiring connection...")
        async with pool.acquire() as conn:
            val = await conn.fetchval('SELECT 1')
            print('DB is alive:', val)
    except Exception as e:
        print(f"DB Error: {type(e).__name__} - {e}")

asyncio.run(test())
