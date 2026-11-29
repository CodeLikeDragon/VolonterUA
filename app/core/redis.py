import redis
import redis.asyncio as async_redis

from app.core.config import settings

redis_client = redis.Redis.from_url(settings.redis_url)
async_redis_client = async_redis.Redis.from_url(settings.redis_url)
