
from contextlib import asynccontextmanager
from datetime import datetime, timezone

from backend.routers.analytics import router as analytics_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routers.chat import router as chat_router
from backend.services.provider_registry import provider_manager
from backend.services.analytics_service import initialize_database


@asynccontextmanager
async def lifespan(app: FastAPI):
    initialize_database()
    yield


app = FastAPI(
    title="AI Orchestrator",
    description="A multi-provider AI orchestration platform",
    version="0.1.0",
    lifespan=lifespan
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://ai-orchestrator-eosin.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def home():
    return {
        "application": "AI Orchestrator",
        "version": "0.1.0",
        "message": "Welcome to AI Orchestrator!",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/v1/info")
async def application_info():
    return {
        "name": "AI Orchestrator",
        "version": "0.1.0",
        "description": "Multi-provider AI orchestration platform",
        "providers": provider_manager.list_providers(),
        "features": [
            "Multi-provider AI integration",
            "Intelligent model routing",
            "Automatic fallback",
            "Usage tracking"
        ]
    }


@app.get("/api/v1/providers")
async def list_providers():
    return {
        "providers": provider_manager.list_providers()
    }


@app.get("/api/v1/providers/metadata")
async def provider_metadata():
    return {
        "providers": provider_manager.get_all_metadata()
    }


app.include_router(
    chat_router,
    prefix="/api/v1",
    tags=["Chat"]
)

app.include_router(
    analytics_router,
    prefix="/api/v1/analytics",
    tags=["Analytics"]
)
