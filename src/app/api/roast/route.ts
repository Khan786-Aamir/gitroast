import { NextRequest, NextResponse } from "next/server";
import { AIError, generateRoast } from "@/lib/ai";
import {
  buildGithubCacheKey,
  buildRoastCacheKey,
  getCachedValue,
  setCachedValue,
} from "@/lib/cache";
import {
  fetchGitHubAnalysis,
  GitHubError,
  validateGithubUsername,
} from "@/lib/github";
import { checkRateLimit } from "@/lib/ratelimit";
import { GitHubAnalysis, RoastApiResponse, RoastMode } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

const VALID_MODES = new Set<RoastMode>([
  "friendly",
  "savage",
  "senior",
  "founder",
]);

function parseMode(raw: unknown): RoastMode {
  if (typeof raw === "string" && VALID_MODES.has(raw as RoastMode)) {
    return raw as RoastMode;
  }
  return "savage";
}

function getClientIdentifier(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local-dev";
}

async function handleRoastRequest(
  request: NextRequest,
  rawUsername: string,
  rawMode: unknown,
  bypassCache = false
): Promise<NextResponse> {
  const validation = validateGithubUsername(rawUsername);
  if (!validation.valid) {
    return NextResponse.json(
      { error: validation.error ?? "Invalid GitHub username." },
      { status: 400 }
    );
  }

  const username = validation.username;
  const mode = parseMode(rawMode);

  // Protect API with rate limiting
  const clientId = getClientIdentifier(request);
  const rateLimit = await checkRateLimit(clientId);

  const rateLimitHeaders: Record<string, string> = {
    "X-RateLimit-Limit": String(rateLimit.limit),
    "X-RateLimit-Remaining": String(rateLimit.remaining),
    "X-RateLimit-Reset": String(rateLimit.reset),
    "Cache-Control": "no-store",
  };

  if (!rateLimit.success) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((rateLimit.reset - Date.now()) / 1000)
    );
    return NextResponse.json(
      {
        error: `Too many roast requests. Please wait ${retryAfterSec}s before trying again.`,
      },
      {
        status: 429,
        headers: {
          ...rateLimitHeaders,
          "Retry-After": String(retryAfterSec),
        },
      }
    );
  }

  try {
    const roastCacheKey = buildRoastCacheKey(username, mode);

    if (!bypassCache) {
      const cachedResponse = await getCachedValue<RoastApiResponse>(roastCacheKey);
      if (cachedResponse) {
        return NextResponse.json(
          {
            ...cachedResponse,
            roast: { ...cachedResponse.roast, cached: true },
          },
          { status: 200, headers: rateLimitHeaders }
        );
      }
    }

    // Reuse cached GitHub analysis for 15 min when switching roast modes
    const githubCacheKey = buildGithubCacheKey(username);
    let profile = !bypassCache
      ? await getCachedValue<GitHubAnalysis>(githubCacheKey)
      : null;

    if (!profile) {
      profile = await fetchGitHubAnalysis(username);
      await setCachedValue(githubCacheKey, profile, 900);
    }

    const roast = await generateRoast(profile, mode);
    const payload: RoastApiResponse = { profile, roast };

    // Temporary cache only (1 hour TTL, never permanent user storage)
    await setCachedValue(roastCacheKey, payload, 3600);

    return NextResponse.json(payload, {
      status: 200,
      headers: rateLimitHeaders,
    });
  } catch (error: unknown) {
    if (error instanceof GitHubError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode, headers: rateLimitHeaders }
      );
    }
    if (error instanceof AIError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode, headers: rateLimitHeaders }
      );
    }

    console.error("[/api/roast] Unexpected error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while roasting this profile." },
      { status: 500, headers: rateLimitHeaders }
    );
  }
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const rawUsername =
    typeof body.username === "string" ? body.username : "";
  const bypassCache = body.refresh === true;

  return handleRoastRequest(request, rawUsername, body.mode, bypassCache);
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawUsername = searchParams.get("username") ?? "";
  const rawMode = searchParams.get("mode");
  const bypassCache = searchParams.get("refresh") === "true";

  return handleRoastRequest(request, rawUsername, rawMode, bypassCache);
}
