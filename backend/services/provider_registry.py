
from backend.providers.groq import GroqProvider
from backend.providers.gemini import GeminiProvider
from backend.providers.mistral import MistralProvider
from backend.providers.openrouter import OpenRouterProvider

from backend.services.provider_manager import ProviderManager


def create_provider_manager() -> ProviderManager:
    manager = ProviderManager()

    manager.register_provider("groq", GroqProvider())
    manager.register_provider("gemini", GeminiProvider())
    manager.register_provider("mistral", MistralProvider())
    manager.register_provider("openrouter", OpenRouterProvider())

    return manager


provider_manager = create_provider_manager()
