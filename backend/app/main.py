# app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

# 1) Create the FastAPI app
app = FastAPI(title="Company Researcher API")

# 2) CORS (reads allowed origins from env; comma-separated)
#    Example .env:
#    CORS_ALLOW_ORIGINS=http://localhost:19006,http://localhost:5173,https://your-frontend-domain.com
cors_origins = [
    o.strip()
    for o in os.getenv(
        "CORS_ALLOW_ORIGINS",
        "http://localhost:19006,http://localhost:5173"  # sensible dev defaults
    ).split(",")
    if o.strip()
]

ALLOWED_ORIGINS = [
    "http://localhost:8081",      # Expo web (dev)
    "http://127.0.0.1:8081",      # sometimes used by Expo web
    "http://localhost:19006",     # older Expo web
    "http://127.0.0.1:19006",     # older Expo web alt
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)

# 3) Include your /research router
#    Make sure you have:
#    backend/app/routers/research.py  with:  router = APIRouter()
from app.routers import research  # requires __init__.py in app/ and routers/
app.include_router(research.router)

# 4) Simple health check
@app.get("/health")
def health():
    return {"status": "ok"}
