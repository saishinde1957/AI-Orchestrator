
import logging

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from backend.services.provider_registry import provider_manager
from backend.services.orchestration_service import FallbackOrchestrator
from backend.services.analytics_service import log_request

logger = logging.getLogger(__name__)

router = APIRouter()

# Shared orchestrator instance
orchestrator = FallbackOrchestrator(provider_manager)


class ChatRequest(BaseModel):
    provider: str = Field(
        default="groq",
        description="Choose a registered AI provider"
    )
    prompt: str = Field(
        min_length=1,
        description="Your prompt for the selected AI provider"
    )


@router.post("/chat")
async def chat(request: ChatRequest):
    try:
        result = await orchestrator.generate_response(
            provider_name=request.provider,
            prompt=request.prompt
        )

        usage = result.get("usage") or {}

        total_tokens = (
            usage.get("total_tokens")
            or usage.get("totalTokenCount")
        )

        log_request(
            requested_provider=result.get(
                "requested_provider", request.provider
            ),
            actual_provider=result.get(
                "provider", request.provider
            ),
            model=result.get("model"),
            total_tokens=total_tokens,
            response_time_ms=result.get("response_time_ms"),
            fallback_used=result.get("fallback_used", False)
        )

        return result

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception:
        logger.exception(
            "AI orchestration request failed: %s",
            request.provider
        )

        raise HTTPException(
            status_code=502,
            detail="AI orchestration request failed. Please try again later."
        )
