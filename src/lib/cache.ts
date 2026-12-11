import { Redis } from "@upstash/redis";

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const MEMORY_CACHE_MAX_SIZE = 200;
const memoryCache = new Map<string, CacheEntry<unknown>>();

let redisClient: Redis | null | undefined;

function getRedisClient(): Redis | null {
  if (redisClient !== undefined) {
    return redisClient;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (url && token) {
    redisClient = new Redis({ url, token });
  } else {
    redisClient = null;
  }

  return redisClient;
}

function pruneMemoryCache(): void {
  const now = Date.now();
  for (const [key, entry] of memoryCache.entries()) {
    if (entry.expiresAt <= now) {
      memoryCache.delete(key);
    }
  }
  if (memoryCache.size >= MEMORY_CACHE_MAX_SIZE) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) {
      memoryCache.delete(oldestKey);
    }
  }
}

export async function getCachedValue<T>(key: string): Promise<T | null> {
  const redis = getRedisClient();

  if (redis) {
    try {
      const data = await redis.get<T>(key);
      return data ?? null;
    } catch (error) {
      console.warn("[GitRoast Cache] Redis get failed, falling back:", error);
    }
  }

  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value as T;
}

export async function setCachedValue<T>(
  key: string,
  value: T,
  ttlSeconds = 3600
): Promise<void> {
  const redis = getRedisClient();

  if (redis) {
    try {
      await redis.set(key, value, { ex: ttlSeconds });
      return;
    } catch (error) {
      console.warn("[GitRoast Cache] Redis set failed, falling back:", error);
    }
  }

  pruneMemoryCache();
  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

export function buildRoastCacheKey(username: string, mode: string): string {
  return `gitroast:v1:roast:${username.toLowerCase()}:${mode}`;
}

export function buildGithubCacheKey(username: string): string {
  return `gitroast:v1:github:${username.toLowerCase()}`;
}
