import asyncio
import uuid
from src.database.connection import get_db_pool

async def check():
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        tid = "014ebec1-337d-48f9-81d1-7e97d7bf9466"
        t = await conn.fetchrow("SELECT status, conversation_id FROM tickets WHERE id = $1", uuid.UUID(tid))
        if not t:
            print("Ticket not found")
            return
            
        m = await conn.fetch("""
            SELECT role, content 
            FROM messages 
            WHERE conversation_id = $1 
            ORDER BY created_at ASC
        """, t["conversation_id"])
        
        print(f"Status: {t['status']}")
        print("Messages:")
        for msg in m:
            print(f"  {msg['role']}: {msg['content']}")

if __name__ == "__main__":
    asyncio.run(check())
