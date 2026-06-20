"""Ticket API endpoints for support ticket management."""

from __future__ import annotations

import logging
import uuid
from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel
from fastapi import APIRouter, HTTPException, Depends, status
from src.api.routes.admin import get_current_admin
from src.database.connection import get_db_pool

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/tickets", tags=["Tickets"])


class TicketMessage(BaseModel):
    """A single message in the ticket conversation."""
    role: str  # 'user' or 'assistant'
    content: str
    timestamp: datetime


class TicketDetailResponse(BaseModel):
    """Full ticket details with conversation history."""
    ticket_id: str
    customer_id: str
    customer_email: Optional[str]
    status: str  # open, resolved, escalated
    priority: str
    category: str
    source_channel: str
    created_at: datetime
    updated_at: Optional[datetime]
    conversation: List[TicketMessage]


@router.get("/{ticket_id}", response_model=TicketDetailResponse)
async def get_ticket(ticket_id: str):
    """Get a support ticket with full conversation history."""
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            # Get ticket details
            ticket = await conn.fetchrow("""
                SELECT t.*, c.email as customer_email
                FROM tickets t
                JOIN customers c ON t.customer_id = c.id
                WHERE t.id::text = $1
            """, ticket_id)

            if not ticket:
                raise HTTPException(status_code=404, detail="Ticket not found")

            # Get conversation messages from the database
            messages = await conn.fetch("""
                SELECT role, content, created_at as timestamp 
                FROM messages 
                WHERE conversation_id = (SELECT conversation_id FROM tickets WHERE id::text = $1)
                ORDER BY created_at ASC
            """, ticket_id)

            conversation = [
                TicketMessage(
                    role=msg['role'],
                    content=msg['content'],
                    timestamp=msg['timestamp']
                )
                for msg in messages
            ]

            if not conversation:
                # Fallback if no messages found yet (unlikely but possible)
                conversation = [
                    TicketMessage(
                        role="user",
                        content=f"Support request submitted via {ticket['source_channel']}",
                        timestamp=ticket['created_at']
                    )
                ]

            return TicketDetailResponse(
                ticket_id=str(ticket['id']),
                customer_id=str(ticket['customer_id']),
                customer_email=ticket.get('customer_email'),
                status=ticket['status'],
                priority=ticket['priority'],
                category=ticket['category'],
                source_channel=ticket['source_channel'],
                created_at=ticket['created_at'],
                updated_at=ticket.get('updated_at'),
                conversation=conversation
            )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching ticket {ticket_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@router.get("/by-customer/{email}")
async def get_tickets_by_customer(email: str):
    """Get all tickets for a customer by email."""
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            tickets = await conn.fetch("""
                SELECT t.*, c.email as customer_email
                FROM tickets t
                JOIN customers c ON t.customer_id = c.id
                WHERE c.email = LOWER($1)
                ORDER BY t.created_at DESC
            """, email)

            return {
                "tickets": [
                    {
                        "ticket_id": str(t['id']),
                        "status": t['status'],
                        "priority": t['priority'],
                        "category": t['category'],
                        "created_at": t['created_at'],
                        "customer_email": t['customer_email']
                    }
                    for t in tickets
                ]
            }

    except Exception as e:
        logger.error(f"Error fetching tickets for {email}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@router.get("/all")
async def get_all_tickets():
    """Get all tickets for the Activity Hub view."""
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            tickets = await conn.fetch("""
                SELECT t.*, c.email as customer_email
                FROM tickets t
                JOIN customers c ON t.customer_id = c.id
                ORDER BY t.created_at DESC
                LIMIT 100
            """)

            return {
                "tickets": [
                    {
                        "id": str(t['id']),
                        "status": t['status'],
                        "priority": t['priority'],
                        "category": t['category'],
                        "source_channel": t['source_channel'],
                        "created_at": t['created_at'],
                        "customer_email": t['customer_email']
                    }
                    for t in tickets
                ]
            }

    except Exception as e:
        logger.error(f"Error fetching all tickets: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@router.patch("/{ticket_id}", tags=["Admin"])
async def update_ticket_status(ticket_id: str, payload: dict, admin = Depends(get_current_admin)):
    """Update ticket status and resolution notes (Admin only)."""
    try:
        status = payload.get("status")
        notes = payload.get("resolution_notes")
        
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            await conn.execute("""
                UPDATE tickets 
                SET status = COALESCE($1, status),
                    resolution_notes = COALESCE($2, resolution_notes),
                    resolved_at = CASE WHEN $1 = 'resolved' THEN NOW() ELSE resolved_at END
                WHERE id::text = $3
            """, status, notes, ticket_id)
            
            return {"message": "Ticket updated successfully"}

    except Exception as e:
        logger.error(f"Error updating ticket {ticket_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@router.delete("/{ticket_id}", tags=["Admin"])
async def delete_ticket(ticket_id: str, admin = Depends(get_current_admin)):
    """Delete a single ticket (Admin only)."""
    try:
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            await conn.execute("DELETE FROM tickets WHERE id::text = $1", ticket_id)
            return {"message": "Ticket deleted successfully"}
    except Exception as e:
        logger.error(f"Error deleting ticket {ticket_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@router.get("/admin/list", tags=["Admin"])
async def list_all_tickets_admin(page: int = 1, limit: int = 10, admin = Depends(get_current_admin)):
    """List all tickets with pagination and customer info (Admin only)."""
    try:
        offset = (page - 1) * limit
        pool = await get_db_pool()
        async with pool.acquire() as conn:
            # Get total count
            total = await conn.fetchval("SELECT COUNT(*) FROM tickets")
            
            # Get paginated data
            tickets = await conn.fetch("""
                SELECT t.*, c.email as customer_email, c.name as customer_name
                FROM tickets t
                JOIN customers c ON t.customer_id = c.id
                ORDER BY t.created_at DESC
                LIMIT $1 OFFSET $2
            """, limit, offset)

            return {
                "data": [
                    {
                        "id": str(t['id']),
                        "status": t['status'],
                        "priority": t['priority'],
                        "category": t['category'],
                        "created_at": t['created_at'],
                        "customer_email": t['customer_email'],
                        "customer_name": t['customer_name']
                    }
                    for t in tickets
                ],
                "pagination": {
                    "page": page,
                    "limit": limit,
                    "total": total,
                    "pages": (total + limit - 1) // limit
                }
            }
    except Exception as e:
        logger.error(f"Error listing admin tickets: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")
