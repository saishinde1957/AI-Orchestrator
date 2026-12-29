
from fastapi import FastAPI
from datetime import datetime, timezone

app = FastAPI(
    title="AI Orchestrator",
    description="A multi-provider AI orchestration platform",
    version="0.1.0"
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
        "providers": [],
        "features": [
            "Multi-provider AI integration",
            "Intelligent model routing",
            "Automatic fallback",
            "Usage tracking"
        ]
    }
