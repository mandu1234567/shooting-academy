"""
main.py — Apex Shooting Academy · FastAPI Backend
Endpoints:
  POST /api/register     — Submit a new registration
  GET  /api/registrations — List all (owner-only, requires API key header)
  GET  /api/health       — Health check
"""

import os
import logging
from datetime import datetime
from typing import Optional

from fastapi import FastAPI, Depends, HTTPException, Request, Header, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field, field_validator
from sqlalchemy.orm import Session
from dotenv import load_dotenv

from database import engine, get_db, Base
from models import Registration, ExperienceLevel, ShootingInterest, RegistrationStatus
from email_service import send_emails

load_dotenv()

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s  %(levelname)s  %(name)s — %(message)s",
)
logger = logging.getLogger("apex")

# ─── Create tables (idempotent on RDS) ────────────────────────────────────────
Base.metadata.create_all(bind=engine)

# ─── App ──────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="Apex Shooting Academy API",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:5173"), "https://apexshootingacademy.in"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Schemas ──────────────────────────────────────────────────────────────────

class RegistrationIn(BaseModel):
    name:       str              = Field(..., min_length=2, max_length=120)
    email:      EmailStr
    phone:      str              = Field(..., min_length=7, max_length=20)
    age:        int              = Field(..., ge=14, le=80)
    experience: ExperienceLevel  = ExperienceLevel.beginner
    interest:   ShootingInterest = ShootingInterest.general
    message:    Optional[str]    = Field(None, max_length=1000)

    @field_validator("name")
    @classmethod
    def sanitize_name(cls, v: str) -> str:
        return v.strip()

    @field_validator("phone")
    @classmethod
    def sanitize_phone(cls, v: str) -> str:
        import re
        clean = re.sub(r"[^\d+\- ()]", "", v.strip())
        if len(clean) < 7:
            raise ValueError("Phone number too short")
        return clean


class RegistrationOut(BaseModel):
    id:         int
    name:       str
    email:      str
    phone:      str
    age:        int
    experience: str
    interest:   str
    status:     str
    created_at: datetime

    class Config:
        from_attributes = True


class HealthOut(BaseModel):
    status:    str
    timestamp: datetime
    db:        str


# ─── Routes ───────────────────────────────────────────────────────────────────

@app.get("/api/health", response_model=HealthOut, tags=["System"])
def health_check(db: Session = Depends(get_db)):
    """Ping endpoint — also verifies RDS connectivity."""
    try:
        db.execute(__import__("sqlalchemy").text("SELECT 1"))
        db_status = "connected"
    except Exception as exc:
        logger.error(f"DB health check failed: {exc}")
        db_status = "error"

    return HealthOut(
        status="ok",
        timestamp=datetime.utcnow(),
        db=db_status,
    )


@app.post("/api/register", response_model=RegistrationOut, status_code=201, tags=["Registration"])
async def create_registration(
    payload:            RegistrationIn,
    background_tasks:   BackgroundTasks,
    request:            Request,
    db:                 Session = Depends(get_db),
):
    """
    Accept a new registration:
    1. Persist to RDS.
    2. Fire background emails (user confirmation + owner notification).
    """
    # Optional: rate-limit by IP in production (use Redis / slowapi)
    client_ip = request.client.host if request.client else None

    reg = Registration(
        name       = payload.name,
        email      = payload.email,
        phone      = payload.phone,
        age        = payload.age,
        experience = payload.experience,
        interest   = payload.interest,
        message    = payload.message,
        ip_address = client_ip,
        status     = RegistrationStatus.pending,
    )

    try:
        db.add(reg)
        db.commit()
        db.refresh(reg)
    except Exception as exc:
        db.rollback()
        logger.error(f"DB insert failed: {exc}")
        raise HTTPException(status_code=500, detail="Database error. Please try again.")

    logger.info(f"New registration #{reg.id}: {reg.name} <{reg.email}>")

    # Send both emails in background — never blocks the response
    email_data = {
        "name":       reg.name,
        "email":      reg.email,
        "phone":      reg.phone,
        "age":        reg.age,
        "experience": reg.experience.value,
        "interest":   reg.interest.value,
        "message":    reg.message or "",
        "created_at": reg.created_at.strftime("%d %b %Y, %I:%M %p UTC"),
    }
    background_tasks.add_task(send_emails, email_data)

    return reg


@app.get("/api/registrations", response_model=list[RegistrationOut], tags=["Admin"])
def list_registrations(
    skip:    int = 0,
    limit:   int = 50,
    status:  Optional[str] = None,
    x_api_key: str = Header(..., description="Owner API key"),
    db:      Session = Depends(get_db),
):
    """
    List registrations — protected by X-API-Key header.
    Set OWNER_API_KEY in .env to secure this endpoint.
    """
    owner_key = os.getenv("OWNER_API_KEY", "")
    if not owner_key or x_api_key != owner_key:
        raise HTTPException(status_code=403, detail="Invalid API key")

    query = db.query(Registration)
    if status:
        try:
            query = query.filter(Registration.status == RegistrationStatus(status))
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Invalid status: {status}")

    return query.order_by(Registration.created_at.desc()).offset(skip).limit(limit).all()


@app.patch("/api/registrations/{reg_id}/status", response_model=RegistrationOut, tags=["Admin"])
def update_status(
    reg_id:    int,
    new_status: str,
    x_api_key: str = Header(...),
    db:        Session = Depends(get_db),
):
    """Update a registration's status (e.g. pending → enrolled)."""
    owner_key = os.getenv("OWNER_API_KEY", "")
    if not owner_key or x_api_key != owner_key:
        raise HTTPException(status_code=403, detail="Invalid API key")

    reg = db.query(Registration).filter(Registration.id == reg_id).first()
    if not reg:
        raise HTTPException(status_code=404, detail="Registration not found")

    try:
        reg.status = RegistrationStatus(new_status)
    except ValueError:
        raise HTTPException(status_code=400, detail=f"Invalid status: {new_status}")

    db.commit()
    db.refresh(reg)
    return reg
