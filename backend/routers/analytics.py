
from fastapi import APIRouter

from backend.services.analytics_service import get_connection
from backend.routers.chat import orchestrator

router = APIRouter()


@router.get("/summary")
async def analytics_summary():
    with get_connection() as connection:

        summary = connection.execute("""
            SELECT
                COUNT(*) AS total_requests,
                COALESCE(SUM(total_tokens), 0) AS total_tokens,
                COALESCE(AVG(response_time_ms), 0) AS average_response_time,
                COALESCE(SUM(fallback_used), 0) AS fallback_count
            FROM request_logs
        """).fetchone()

        provider_usage = connection.execute("""
            SELECT
                actual_provider AS provider,
                COUNT(*) AS requests,
                COALESCE(SUM(total_tokens), 0) AS tokens
            FROM request_logs
            GROUP BY actual_provider
        """).fetchall()

    total_requests = summary["total_requests"]
    fallback_count = summary["fallback_count"]

    fallback_rate = (
        (fallback_count / total_requests) * 100
        if total_requests > 0 else 0
    )

    return {
        "total_requests": total_requests,
        "total_tokens": summary["total_tokens"],
        "average_response_time_ms": round(
            summary["average_response_time"], 2
        ),
        "fallback_count": fallback_count,
        "fallback_rate_percent": round(fallback_rate, 2),
        "provider_usage": [
            dict(row) for row in provider_usage
        ]
    }


@router.get("/providers/performance")
async def provider_performance():
    return {
        "providers": orchestrator.provider_stats
    }
