
import time
import logging
from abc import ABC, abstractmethod

from backend.services.provider_manager import ProviderManager

logger = logging.getLogger(__name__)


class BaseOrchestrator(ABC):

    @abstractmethod
    async def generate_response(
        self,
        provider_name: str,
        prompt: str
    ) -> dict:
        pass


class DirectOrchestrator(BaseOrchestrator):

    def __init__(self, provider_manager: ProviderManager):
        self.provider_manager = provider_manager

    async def generate_response(
        self,
        provider_name: str,
        prompt: str
    ) -> dict:

        return await self.provider_manager.generate_response(
            provider_name=provider_name,
            prompt=prompt
        )


class FallbackOrchestrator(BaseOrchestrator):

    def __init__(self, provider_manager: ProviderManager):
        self.provider_manager = provider_manager

        self.provider_stats = {}

        for name in self.provider_manager.list_providers():
            self.provider_stats[name] = {
                "total_requests": 0,
                "successful_requests": 0,
                "failed_requests": 0,
                "total_response_time_ms": 0,
                "average_response_time_ms": 0
            }

    def update_stats(self, provider_name, success, response_time_ms):

        stats = self.provider_stats[provider_name]

        stats["total_requests"] += 1

        if success:
            stats["successful_requests"] += 1
        else:
            stats["failed_requests"] += 1

        stats["total_response_time_ms"] += response_time_ms

        stats["average_response_time_ms"] = round(
            stats["total_response_time_ms"] / stats["total_requests"],
            2
        )

    async def generate_response(
        self,
        provider_name: str,
        prompt: str
    ) -> dict:

        start_time = time.perf_counter()
        requested_provider = provider_name.lower()

        primary_provider = self.provider_manager.get_provider(
            requested_provider
        )

        try:
            provider_start = time.perf_counter()

            result = await primary_provider.generate_response(prompt)

            provider_time = round(
                (time.perf_counter() - provider_start) * 1000, 2
            )

            self.update_stats(
                requested_provider,
                True,
                provider_time
            )

            result["requested_provider"] = requested_provider
            result["fallback_used"] = False
            result["response_time_ms"] = round(
                (time.perf_counter() - start_time) * 1000, 2
            )

            return result

        except Exception as primary_error:

            logger.exception(
                "Primary provider '%s' failed: %s",
                requested_provider,
                primary_error
            )

            primary_time = round(
                (time.perf_counter() - start_time) * 1000, 2
            )

            self.update_stats(
                requested_provider,
                False,
                primary_time
            )

            fallback_providers = [
                name
                for name in self.provider_manager.list_providers()
                if name != requested_provider
            ]

            for fallback_name in fallback_providers:

                fallback_provider = self.provider_manager.get_provider(
                    fallback_name
                )

                try:
                    provider_start = time.perf_counter()

                    result = await fallback_provider.generate_response(
                        prompt
                    )

                    provider_time = round(
                        (time.perf_counter() - provider_start) * 1000, 2
                    )

                    self.update_stats(
                        fallback_name,
                        True,
                        provider_time
                    )

                    result["requested_provider"] = requested_provider
                    result["fallback_used"] = True
                    result["response_time_ms"] = round(
                        (time.perf_counter() - start_time) * 1000, 2
                    )

                    return result

                except Exception as fallback_error:

                    logger.exception(
                        "Fallback provider '%s' failed: %s",
                        fallback_name,
                        fallback_error
                    )

                    fallback_time = round(
                        (time.perf_counter() - provider_start) * 1000, 2
                    )

                    self.update_stats(
                        fallback_name,
                        False,
                        fallback_time
                    )

                    continue

            raise RuntimeError(
                "The selected provider and all fallback providers failed."
            ) from primary_error
