import asyncio
import uuid
import json
from src.database.connection import get_db_pool

async def check():
    ticket_id = "0ffdcb25-1c9f-4fdb-8ae9-327cc6d9fe14"
    print(f"--- Checking Ticket {ticket_id} ---")
    
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            ticket = await conn.fetchrow("SELECT * FROM tickets WHERE id = $1", uuid.UUID(ticket_id))
            if not ticket:
                print("❌ Ticket not found in DB.")
                return
            
            print(f"Ticket Status: {ticket['status']}")
            print(f"Conversation ID: {ticket['conversation_id']}")
            
            messages = await conn.fetch(
                "SELECT role, content, direction, delivery_status FROM messages WHERE conversation_id = $1 ORDER BY created_at ASC",
                ticket['conversation_id']
            )
            
            print(f"Total Messages: {len(messages)}")
            for msg in messages:
                print(f" [{msg['role']} | {msg['direction']}]: {msg['content'][:60]}...")
                
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(check())
