from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.deps import get_current_user, get_db
from app.models.models import FarmerActivity, FarmerProfile, User
from app.schemas.schemas import ActivityCreate, ActivityOut

router = APIRouter(prefix="/activities", tags=["activities"])


def _get_profile(db: Session, user: User) -> FarmerProfile:
    profile = db.query(FarmerProfile).filter(FarmerProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Farmer profile not found")
    return profile


@router.get("", response_model=list[ActivityOut])
def list_activities(
    current_user: User = Depends(get_current_user), db: Session = Depends(get_db)
):
    profile = _get_profile(db, current_user)
    return db.query(FarmerActivity).filter(FarmerActivity.farmer_id == profile.id).all()


@router.post("", response_model=ActivityOut, status_code=status.HTTP_201_CREATED)
def create_activity(
    payload: ActivityCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = _get_profile(db, current_user)
    activity = FarmerActivity(farmer_id=profile.id, **payload.model_dump())
    db.add(activity)
    db.commit()
    db.refresh(activity)
    return activity


@router.delete("/{activity_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_activity(
    activity_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = _get_profile(db, current_user)
    act = (
        db.query(FarmerActivity)
        .filter(FarmerActivity.id == activity_id, FarmerActivity.farmer_id == profile.id)
        .first()
    )
    if not act:
        raise HTTPException(status_code=404, detail="Activity not found")
    db.delete(act)
    db.commit()
