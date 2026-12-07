from pydantic import BaseModel, ConfigDict, EmailStr, Field


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    name: str = Field(min_length=2, max_length=120)
    farm_name: str = Field(min_length=2, max_length=160)
    location_label: str = Field(min_length=2, max_length=160)
    region_code: str = "IN-TN"
    acreage: float = Field(gt=0, default=1.0)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class FarmerProfileOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    farm_name: str
    location_label: str
    region_code: str
    acreage: float
    primary_crops: str


class FarmCreate(BaseModel):
    name: str = Field(min_length=1, max_length=160)
    location_label: str = Field(min_length=1, max_length=160)
    acreage: float = Field(gt=0)
    crop_type: str = Field(min_length=1, max_length=120)
    soil_type: str = "Loamy"
    irrigation_type: str = "Seasonal"
    soil_ph: float = Field(ge=3.0, le=10.0, default=6.5)
    moisture: float = Field(ge=0.0, le=100.0, default=60.0)
    growth_stage: str = "Vegetative"


class FarmOut(FarmCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int
    farmer_id: int


class ActivityCreate(BaseModel):
    category: str = Field(min_length=2, max_length=120)
    species_or_crop: str = Field(min_length=1, max_length=160)
    scale_label: str = "Unspecified"
    season_or_cycle: str = "Year-round"
    infrastructure: str = ""
    byproducts: str = ""


class ActivityOut(ActivityCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int
    farmer_id: int
