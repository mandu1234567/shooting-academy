"""
models.py — Database models for Apex Shooting Academy.
"""

from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, Enum
from database import Base
import enum


class ExperienceLevel(str, enum.Enum):
    beginner     = "beginner"
    intermediate = "intermediate"
    advanced     = "advanced"
    competitive  = "competitive"


class ShootingInterest(str, enum.Enum):
    pistol  = "pistol"
    rifle   = "rifle"
    shotgun = "shotgun"
    sniper  = "sniper"
    general = "general"


class RegistrationStatus(str, enum.Enum):
    pending   = "pending"
    contacted = "contacted"
    enrolled  = "enrolled"
    rejected  = "rejected"


class Registration(Base):
    """
    Stores every academy registration request.
    Maps to the `registrations` table on AWS RDS.
    """
    __tablename__ = "registrations"

    id          = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name        = Column(String(120), nullable=False)
    email       = Column(String(254), nullable=False, index=True)
    phone       = Column(String(20),  nullable=False)
    age         = Column(Integer,     nullable=False)
    experience  = Column(
        Enum(ExperienceLevel, name="experience_level"),
        default=ExperienceLevel.beginner,
        nullable=False
    )
    interest    = Column(
        Enum(ShootingInterest, name="shooting_interest"),
        default=ShootingInterest.general,
        nullable=False
    )
    message     = Column(Text, nullable=True)
    status      = Column(
        Enum(RegistrationStatus, name="registration_status"),
        default=RegistrationStatus.pending,
        nullable=False
    )
    ip_address  = Column(String(45), nullable=True)
    created_at  = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at  = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<Registration #{self.id} {self.name} ({self.email}) — {self.status}>"
