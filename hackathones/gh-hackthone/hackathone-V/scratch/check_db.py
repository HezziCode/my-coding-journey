
import os
import asyncio
import asyncpg
from dotenv import load_dotenv

load_dotenv()

async def check_latest_messages():
    conn = await asyncpg.connect(
        host=os.getenv("POSTGRES_HOST"),
        database=os.getenv("POSTGRES_DB"),
        user=os.getenv("POSTGRES_USER"),
        password=os.getenv("POSTGRES_PASSWORD"),
        port=os.getenv("POSTGRES_PORT")
    )
    
    rows = await conn.fetch('''
        SELECT content, direction, role, created_at, channel 
        FROM messages 
        ORDER BY created_at DESC 
        LIMIT 5
    ''')
    
    for row in rows:
        print(f"[{row['created_at']}] {row['channel']} {row['direction']} ({row['role']}): {row['content']}")
    
    await conn.close()

if __name__ == "__main__":
    asyncio.run(check_latest_messages())
