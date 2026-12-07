from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, Float, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(32), default="farmer")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    farmer_profile: Mapped["FarmerProfile"] = relationship(
        back_populates="user", uselist=False, cascade="all, delete-orphan"
    )


class FarmerProfile(Base):
    __tablename__ = "farmer_profiles"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    name: Mapped[str] = mapped_column(String(120))
    farm_name: Mapped[str] = mapped_column(String(160))
    location_label: Mapped[str] = mapped_column(String(160))
    region_code: Mapped[str] = mapped_column(String(32), default="IN-TN")
    acreage: Mapped[float] = mapped_column(Float, default=1.0)
    primary_crops: Mapped[str] = mapped_column(Text, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=utcnow, onupdate=utcnow
    )

    user: Mapped["User"] = relationship(back_populates="farmer_profile")
    farms: Mapped[list["Farm"]] = relationship(
        back_populates="farmer", cascade="all, delete-orphan"
    )
    activities: Mapped[list["FarmerActivity"]] = relationship(
        back_populates="farmer", cascade="all, delete-orphan"
    )


class Farm(Base):
    __tablename__ = "farms"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    farmer_id: Mapped[int] = mapped_column(ForeignKey("farmer_profiles.id", ondelete="CASCADE"), index=True)
    name: Mapped[str] = mapped_column(String(160))
    location_label: Mapped[str] = mapped_column(String(160))
    acreage: Mapped[float] = mapped_column(Float)
    crop_type: Mapped[str] = mapped_column(String(120))
    soil_type: Mapped[str] = mapped_column(String(64), default="Loamy")
    irrigation_type: Mapped[str] = mapped_column(String(64), default="Seasonal")
    soil_ph: Mapped[float] = mapped_column(Float, default=6.5)
    moisture: Mapped[float] = mapped_column(Float, default=60.0)
    growth_stage: Mapped[str] = mapped_column(String(64), default="Vegetative")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    farmer: Mapped["FarmerProfile"] = relationship(back_populates="farms")


class FarmerActivity(Base):
    __tablename__ = "farmer_activities"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    farmer_id: Mapped[int] = mapped_column(ForeignKey("farmer_profiles.id", ondelete="CASCADE"), index=True)
    category: Mapped[str] = mapped_column(String(120))
    species_or_crop: Mapped[str] = mapped_column(String(160))
    scale_label: Mapped[str] = mapped_column(String(120), default="Unspecified")
    season_or_cycle: Mapped[str] = mapped_column(String(120), default="Year-round")
    infrastructure: Mapped[str] = mapped_column(Text, default="")
    byproducts: Mapped[str] = mapped_column(Text, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    farmer: Mapped["FarmerProfile"] = relationship(back_populates="activities")
