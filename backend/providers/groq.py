
import os

import httpx
from dotenv import load_dotenv

from backend.providers.base import BaseProvider

load_dotenv()


class GroqProvider(BaseProvider):
        
    """
    Groq AI provider implementation.
    """
    provider_name = "groq"
    def __init__(self):
        self.api_key = os.getenv("GROQ_API_KEY")
        self.model = os.getenv(
            "GROQ_MODEL",
            "openai/gpt-oss-20b"
        )
        self.api_url = (
            "https://api.groq.com/openai/v1/chat/completions"
        )

    async def generate_response(self, prompt: str) -> dict:
        if not self.api_key:
            raise ValueError(
                "GROQ_API_KEY is missing from the .env file"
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
            "max_completion_tokens": 2048,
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
            "provider": "groq",
            "model": result["model"],
            "response": result["choices"][0]["message"]["content"],
            "usage": result.get("usage", {}),
        }
