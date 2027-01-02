
import os

import httpx
from dotenv import load_dotenv

from backend.providers.base import BaseProvider

load_dotenv()


class MistralProvider(BaseProvider):
    """
    Mistral AI provider implementation.
    """

    provider_name = "mistral"

    def __init__(self):
        self.api_key = os.getenv("MISTRAL_API_KEY")

        self.model = os.getenv(
            "MISTRAL_MODEL",
            "mistral-small-latest"
        )

        self.api_url = (
            "https://api.mistral.ai/v1/chat/completions"
        )

    async def generate_response(self, prompt: str) -> dict:

        if not self.api_key:
            raise ValueError(
                "MISTRAL_API_KEY is missing from the .env file"
            )

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }

        payload = {
            "model": self.model,
            "messages": [
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            "temperature": 0.7,
            "max_tokens": 2048,
        }

        async with httpx.AsyncClient(timeout=60.0) as client:

            response = await client.post(
                self.api_url,
                headers=headers,
                json=payload,
            )

            response.raise_for_status()
            result = response.json()

        return {
            "provider": "mistral",
            "model": result["model"],
            "response": result["choices"][0]["message"]["content"],
            "usage": result.get("usage", {}),
        }
