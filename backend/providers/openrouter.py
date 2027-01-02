
import os
import httpx
from dotenv import load_dotenv

from backend.providers.base import BaseProvider

load_dotenv()


class OpenRouterProvider(BaseProvider):
    provider_name = "openrouter"

    def __init__(self):
        self.api_key = os.getenv("OPENROUTER_API_KEY")
        self.model = os.getenv(
            "OPENROUTER_MODEL",
            "z-ai/glm-5.3:free"
        )
        self.api_url = "https://openrouter.ai/api/v1/chat/completions"

    async def generate_response(self, prompt: str) -> dict:
        if not self.api_key:
            raise ValueError(
                "OPENROUTER_API_KEY is missing from the .env file"
            )

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            "X-Title": "AI Orchestrator",
        }

        payload = {
            "model": self.model,
            "messages": [
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.7,
            "max_tokens": 2048,
        }

        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                self.api_url,
                headers=headers,
                json=payload
            )

            if response.is_error:
                raise RuntimeError(
                    f"OpenRouter API error ({response.status_code}): "
                    f"{response.text}"
                )

            result = response.json()

        return {
            "provider": "openrouter",
            "model": result.get("model", self.model),
            "response": result["choices"][0]["message"]["content"],
            "usage": result.get("usage", {}),
        }
