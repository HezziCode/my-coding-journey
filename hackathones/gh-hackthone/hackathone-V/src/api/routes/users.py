from fastapi import APIRouter, HTTPException, Depends, status
from typing import List, Optional
from src.database.connection import get_db_pool
from src.api.routes.admin import get_current_admin
from pydantic import BaseModel
from datetime import datetime

router = APIRouter(prefix="/admin/users", tags=["Users"])

# --- Schemas ---

class UserSummary(BaseModel):
    id: str
    name: Optional[str]
    email: Optional[str]
    phone: Optional[str]
    total_tickets: int
    created_at: datetime

class TicketShort(BaseModel):
    id: str
    subject: Optional[str]
    status: str
    created_at: datetime

class UserDetail(BaseModel):
    id: str
    name: Optional[str]
    email: Optional[str]
    phone: Optional[str]
    created_at: datetime
    tickets: List[TicketShort]

# --- Routes ---

@router.get("/", response_model=List[UserSummary])
async def list_users(admin = Depends(get_current_admin)):
    """List all customers with basic statistics."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        users = await conn.fetch("""
            SELECT c.id, c.name, c.email, c.phone, c.created_at,
                   (SELECT COUNT(*) FROM tickets WHERE customer_id = c.id) as total_tickets
            FROM customers c
            ORDER BY c.created_at DESC
        """)
        
        return [
            UserSummary(
                id=str(user['id']),
                name=user['name'],
                email=user['email'],
                phone=user['phone'],
                total_tickets=user['total_tickets'],
                created_at=user['created_at']
            )
            for user in users
        ]

@router.get("/{user_id}", response_model=UserDetail)
async def get_user_detail(user_id: str, admin = Depends(get_current_admin)):
    """Get detailed customer profile and ticket history."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        user = await conn.fetchrow(
            "SELECT id, name, email, phone, created_at FROM customers WHERE id::text = $1",
            user_id
        )
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        tickets = await conn.fetch(
            "SELECT id, category as subject, status, created_at FROM tickets WHERE customer_id::text = $1 ORDER BY created_at DESC",
            user_id
        )
        
        return UserDetail(
            id=str(user['id']),
            name=user['name'],
            email=user['email'],
            phone=user['phone'],
            created_at=user['created_at'],
            tickets=[
                TicketShort(
                    id=str(t['id']),
                    subject=t['subject'],
                    status=t['status'],
                    created_at=t['created_at']
                )
                for t in tickets
            ]
        )

@router.delete("/{user_id}")
async def delete_user(user_id: str, admin = Depends(get_current_admin)):
    """Permanently delete a user and all their associated data (Cascading)."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        # Check if exists
        exists = await conn.fetchval("SELECT id FROM customers WHERE id::text = $1", user_id)
        if not exists:
            raise HTTPException(status_code=404, detail="User not found")
        
        # Delete user - ON DELETE CASCADE will handle tickets, conversations, messages
        await conn.execute("DELETE FROM customers WHERE id::text = $1", user_id)
        
        return {"message": "User and all associated data deleted permanently"}
