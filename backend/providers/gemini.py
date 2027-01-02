
import os

import httpx
from dotenv import load_dotenv

from backend.providers.base import BaseProvider

load_dotenv()


class GeminiProvider(BaseProvider):
    """
    Google Gemini AI provider implementation.
    """

    provider_name = "gemini"

    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")

        self.model = os.getenv(
            "GEMINI_MODEL",
            "gemini-3.8-flash"
        )

        self.api_url = (
            "https://generativelanguage.googleapis.com/v1beta/"
            f"models/{self.model}:generateContent"
        )

    async def generate_response(self, prompt: str) -> dict:

        if not self.api_key:
            raise ValueError(
                "GEMINI_API_KEY is missing from the .env file"
            )

        headers = {
            "x-goog-api-key": self.api_key,
            "Content-Type": "application/json",
        }

        payload = {
            "contents": [
                {
                    "parts": [
                        {"text": prompt}
                    ]
                }
            ],
            "generationConfig": {
                "temperature": 0.7,
                "maxOutputTokens": 2048,
            },
        }

        async with httpx.AsyncClient(timeout=120.0) as client:

            response = await client.post(
                self.api_url,
                headers=headers,
                json=payload,
            )

            # Print Google's actual error response.
            if response.is_error:
                print(
                    "GEMINI ERROR DETAILS:",
                    response.status_code,
                    response.text
                )

            response.raise_for_status()

            result = response.json()

        # Validate the generated response.
        candidates = result.get("candidates", [])

        if not candidates:
            raise RuntimeError(
                f"Gemini returned no candidates: {result}"
            )

        content = candidates[0].get("content", {})
        parts = content.get("parts", [])

        if not parts:
            raise RuntimeError(
                f"Gemini returned no response text: {result}"
            )

        return {
            "provider": "gemini",
            "model": self.model,
            "response": parts[0].get("text", ""),
            "usage": result.get("usageMetadata", {}),
        }
