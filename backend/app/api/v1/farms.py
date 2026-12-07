from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.deps import get_current_user, get_db
from app.models.models import Farm, FarmerProfile, User
from app.schemas.schemas import FarmCreate, FarmOut

router = APIRouter(prefix="/farms", tags=["farms"])


def _get_profile(db: Session, user: User) -> FarmerProfile:
    profile = db.query(FarmerProfile).filter(FarmerProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Farmer profile not found")
    return profile


@router.get("", response_model=list[FarmOut])
def list_farms(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = _get_profile(db, current_user)
    return db.query(Farm).filter(Farm.farmer_id == profile.id).all()


@router.post("", response_model=FarmOut, status_code=status.HTTP_201_CREATED)
def create_farm(
    payload: FarmCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = _get_profile(db, current_user)
    farm = Farm(farmer_id=profile.id, **payload.model_dump())
    db.add(farm)
    db.commit()
    db.refresh(farm)
    return farm


@router.delete("/{farm_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_farm(
    farm_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = _get_profile(db, current_user)
    farm = db.query(Farm).filter(Farm.id == farm_id, Farm.farmer_id == profile.id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm not found")
    db.delete(farm)
    db.commit()
