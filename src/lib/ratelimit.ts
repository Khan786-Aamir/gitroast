import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;

const memoryHits = new Map<string, number[]>();
let upstashRatelimit: Ratelimit | null | undefined;

function getUpstashRatelimit(): Ratelimit | null {
  if (upstashRatelimit !== undefined) {
    return upstashRatelimit;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (url && token) {
    const redis = new Redis({ url, token });
    upstashRatelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "1 m"),
      analytics: true,
      prefix: "gitroast:ratelimit",
    });
  } else {
    upstashRatelimit = null;
  }

  return upstashRatelimit;
}

export async function checkRateLimit(identifier: string): Promise<RateLimitResult> {
  const limiter = getUpstashRatelimit();

  if (limiter) {
    try {
      const result = await limiter.limit(identifier);
      return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
      };
    } catch (error) {
      console.warn("[GitRoast RateLimit] Upstash failed, using local limiter:", error);
    }
  }

  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const timestamps = (memoryHits.get(identifier) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (timestamps.length >= MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    memoryHits.set(identifier, timestamps);
    return {
      success: false,
      limit: MAX_REQUESTS,
      remaining: 0,
      reset: oldest + WINDOW_MS,
    };
  }

  timestamps.push(now);
  memoryHits.set(identifier, timestamps);

  // Prevent unbounded growth in long-running dev instances
  if (memoryHits.size > 500) {
    for (const [key, list] of memoryHits.entries()) {
      if (list.every((ts) => ts <= windowStart)) {
        memoryHits.delete(key);
      }
    }
  }

  return {
    success: true,
    limit: MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - timestamps.length),
    reset: now + WINDOW_MS,
  };
}
