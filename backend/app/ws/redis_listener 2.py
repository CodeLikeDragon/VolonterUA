import asyncio
import json
import logging

from redis.exceptions import ConnectionError as RedisConnectionError

from app.core.redis import async_redis_client
from app.ws.manager import manager

logger = logging.getLogger(__name__)

RECONNECT_DELAY_SECONDS = 3


async def redis_listener():
    while True:
        pubsub = async_redis_client.pubsub()
        try:
            await pubsub.psubscribe("user:*")
            async for message in pubsub.listen():
                if message["type"] != "pmessage":
                    continue
                try:
                    channel = message["channel"].decode()
                    user_id = channel.split(":", 1)[1]
                    data = json.loads(message["data"])
                    await manager.send(user_id, data)
                except Exception:
                    logger.exception("Failed to handle redis message")
        except asyncio.CancelledError:
            raise
        except (RedisConnectionError, OSError):
            logger.warning(
                "Redis unavailable, retrying in %ss", RECONNECT_DELAY_SECONDS
            )
            await asyncio.sleep(RECONNECT_DELAY_SECONDS)
        finally:
            try:
                await pubsub.aclose()
            except Exception:
                pass
