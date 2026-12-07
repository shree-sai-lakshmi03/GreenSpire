from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import activities, auth, farms
from app.core.config import settings
from app.db.base import Base
from app.db.session import engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AgriSentry / Greenspire API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in settings.CORS_ORIGINS.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1")
app.include_router(farms.router, prefix="/api/v1")
app.include_router(activities.router, prefix="/api/v1")


@app.get("/health")
def health_check():
    return {"status": "ok"}
