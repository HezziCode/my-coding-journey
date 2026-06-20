from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel
from datetime import datetime, timedelta
from typing import Optional, List
from src.database.connection import get_db_pool
from src.lib.auth_utils import (
    get_password_hash, 
    verify_password, 
    create_access_token, 
    decode_access_token
)

router = APIRouter(prefix="/admin", tags=["Admin"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/admin/login")

# --- Schemas ---

class AdminSetupRequest(BaseModel):
    password: str

class AdminLoginRequest(BaseModel):
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

# --- Auth Dependency ---

async def get_current_admin(token: str = Depends(oauth2_scheme)):
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return payload

# --- Routes ---

@router.post("/setup", response_model=Token)
async def setup_admin(request: AdminSetupRequest):
    """Initial setup to set the master admin password."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        # Check if already setup
        exists = await conn.fetchval("SELECT COUNT(*) FROM admin_config")
        if exists > 0:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Admin already configured"
            )
        
        # Hash and save
        hashed_pw = get_password_hash(request.password)
        await conn.execute(
            "INSERT INTO admin_config (password_hash) VALUES ($1)",
            hashed_pw
        )
        
        # Return login token immediately
        access_token = create_access_token(data={"sub": "admin"})
        return {"access_token": access_token, "token_type": "bearer"}

@router.post("/login", response_model=Token)
async def login_admin(request: AdminLoginRequest):
    """Login with master password to get a JWT."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        # Get hashed password
        hashed_pw = await conn.fetchval("SELECT password_hash FROM admin_config LIMIT 1")
        if not hashed_pw:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Admin not setup. Please go to setup first."
            )
        
        # Verify
        if not verify_password(request.password, hashed_pw):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect password"
            )
        
        # Issue token
        access_token = create_access_token(data={"sub": "admin"})
        return {"access_token": access_token, "token_type": "bearer"}

@router.get("/stats")
async def get_admin_stats(admin = Depends(get_current_admin)):
    """Get high-level statistics for the admin dashboard."""
    pool = await get_db_pool()
    async with pool.acquire() as conn:
        # Ticket counts
        total_tickets = await conn.fetchval("SELECT COUNT(*) FROM tickets")
        open_tickets = await conn.fetchval("SELECT COUNT(*) FROM tickets WHERE status = 'open'")
        resolved_tickets = await conn.fetchval("SELECT COUNT(*) FROM tickets WHERE status = 'resolved'")
        escalated_tickets = await conn.fetchval("SELECT COUNT(*) FROM tickets WHERE status = 'escalated'")
        
        # User counts
        total_users = await conn.fetchval("SELECT COUNT(*) FROM customers")
        
        # Response time (avg) - simple mock for now or calculate from messages
        # Here we can just return what we have in agent_metrics if any
        
        return {
            "tickets": {
                "total": total_tickets,
                "open": open_tickets,
                "resolved": resolved_tickets,
                "escalated": escalated_tickets
            },
            "users": {
                "total": total_users
            },
            "system": {
                "health": "healthy",
                "uptime": "99.9%"
            }
        }
