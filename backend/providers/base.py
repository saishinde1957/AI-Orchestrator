
from abc import ABC, abstractmethod


class BaseProvider(ABC):
    """
    Common interface for all AI providers.
    """

    provider_name = "unknown"

    capabilities = {
        "text": True,
        "vision": False,
        "tool_calling": False,
        "embeddings": False,
    }

    @abstractmethod
    async def generate_response(self, prompt: str) -> dict:
        """
        Generate a response from the AI provider.
        """
        pass

    def get_metadata(self) -> dict:
        """
        Return information about this provider.
        """
        return {
            "name": self.provider_name,
            "model": getattr(self, "model", None),
            "capabilities": self.capabilities.copy(),
        }
