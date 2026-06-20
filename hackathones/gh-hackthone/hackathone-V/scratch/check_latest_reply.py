import asyncio
import os
import sys

# Add current directory to path
sys.path.append(os.getcwd())

from src.database.connection import get_db_pool

async def main():
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            row = await conn.fetchrow("""
                SELECT m.content, t.id as ticket_id, c.email
                FROM messages m
                JOIN conversations conv ON conv.id = m.conversation_id
                JOIN tickets t ON t.conversation_id = conv.id
                JOIN customers c ON c.id = t.customer_id
                WHERE m.role = 'agent' 
                ORDER BY m.created_at DESC 
                LIMIT 1
            """)
            if row:
                print(f"\n--- Latest AI Response ---")
                print(f"Ticket: {row['ticket_id']}")
                print(f"To: {row['email']}")
                print(f"Message:\n{row['content']}")
                print("-" * 30)
            else:
                print("No AI replies found in the database yet.")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(main())
