
import os
import asyncio
import asyncpg
from dotenv import load_dotenv

load_dotenv()

async def check_outbound_messages():
    conn = await asyncpg.connect(
        host=os.getenv("POSTGRES_HOST"),
        database=os.getenv("POSTGRES_DB"),
        user=os.getenv("POSTGRES_USER"),
        password=os.getenv("POSTGRES_PASSWORD"),
        port=os.getenv("POSTGRES_PORT")
    )
    
    rows = await conn.fetch('''
        SELECT id, content, direction, delivery_status, channel_message_id, created_at 
        FROM messages 
        WHERE direction = 'outbound'
        ORDER BY created_at DESC 
        LIMIT 5
    ''')
    
    for row in rows:
        print(f"[{row['created_at']}] ID: {row['id']} | Status: {row['delivery_status']} | SID: {row['channel_message_id']} | Content: {row['content'][:50]}...")
    
    await conn.close()

if __name__ == "__main__":
    asyncio.run(check_outbound_messages())
