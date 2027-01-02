
from backend.providers.base import BaseProvider


class ProviderManager:
    """
    Registers and manages multiple AI providers.
    """

    def __init__(self):
        self.providers: dict[str, BaseProvider] = {}

    def register_provider(
        self,
        name: str,
        provider: BaseProvider
    ):
        """
        Register an AI provider.
        """
        self.providers[name.lower()] = provider

    def get_provider(self, name: str) -> BaseProvider:
        """
        Retrieve a provider by name.
        """
        provider = self.providers.get(name.lower())

        if provider is None:
            raise ValueError(
                f"Provider '{name}' is not registered."
            )

        return provider

    def list_providers(self) -> list[str]:
        """
        Return all registered provider names.
        """
        return list(self.providers.keys())

    def get_all_metadata(self) -> list[dict]:
        """
        Return metadata for all registered providers.
        """
        return [
            provider.get_metadata()
            for provider in self.providers.values()
        ]

    async def generate_response(
        self,
        provider_name: str,
        prompt: str
    ) -> dict:
        """
        Generate a response using the selected provider.
        """
        provider = self.get_provider(provider_name)

        return await provider.generate_response(prompt)
