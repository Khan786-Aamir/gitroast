import Groq from "groq-sdk";
import { buildSystemPrompt, buildUserPrompt } from "./prompts";
import { GitHubAnalysis, RoastMode, RoastOutput, RoastScores } from "./types";

export class AIError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = "AIError";
    this.statusCode = statusCode;
  }
}

const MAX_TOKENS = 4096;

function clampScore(value: unknown, fallback: number): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function normalizeStringArray(
  value: unknown,
  fallback: string[]
): string[] {
  if (!Array.isArray(value)) return fallback;
  const cleaned = value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 4);
  return cleaned.length > 0 ? cleaned : fallback;
}

function parseRoastJson(raw: string): Record<string, unknown> {
  const trimmed = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  try {
    return JSON.parse(trimmed) as Record<string, unknown>;
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1)) as Record<
        string,
        unknown
      >;
    }
    throw new Error("Invalid JSON payload from AI model");
  }
}

export function getGroqModel(): string {
  return process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile";
}

function getHttpStatus(error: unknown): number {
  if (typeof error === "object" && error !== null && "status" in error) {
    const status = Number((error as { status: unknown }).status);
    if (Number.isFinite(status)) return status;
  }
  return 502;
}

async function requestGroqCompletion(
  groq: Groq,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  temperature: number,
  useJsonMode: boolean
): Promise<string> {
  const completion = await groq.chat.completions.create({
    model,
    temperature,
    max_tokens: MAX_TOKENS,
    ...(useJsonMode ? { response_format: { type: "json_object" as const } } : {}),
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content || !content.trim()) {
    throw new AIError("Groq returned an empty response.", 502);
  }
  return content;
}

export async function generateRoast(
  analysis: GitHubAnalysis,
  mode: RoastMode
): Promise<RoastOutput> {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    throw new AIError(
      "GROQ_API_KEY is not configured on the server.",
      503
    );
  }

  const groq = new Groq({ apiKey });
  const model = getGroqModel();
  const systemPrompt = buildSystemPrompt(mode);
  const userPrompt = buildUserPrompt(analysis);
  const temperature = mode === "senior" ? 0.65 : 0.75;

  let parsed: Record<string, unknown> | null = null;
  let lastError: unknown = null;

  // Attempt 1: strict JSON mode; Attempt 2: fallback without response_format
  for (const useJsonMode of [true, false]) {
    try {
      const rawContent = await requestGroqCompletion(
        groq,
        model,
        systemPrompt,
        userPrompt,
        temperature,
        useJsonMode
      );
      parsed = parseRoastJson(rawContent);
      break;
    } catch (error: unknown) {
      lastError = error;
      const status = getHttpStatus(error);

      // Fail fast on auth or rate-limit errors
      if (status === 401) {
        throw new AIError("Invalid GROQ_API_KEY configured on the server.", 502);
      }
      if (status === 429) {
        throw new AIError(
          "AI roast engine is temporarily busy (Groq rate limit). Please retry in a few seconds.",
          429
        );
      }

      // Retry once without response_format if JSON validation/parsing failed
      if (useJsonMode) {
        console.warn(
          "[GitRoast AI] First attempt failed, retrying without json_object mode:",
          error instanceof Error ? error.message : error
        );
        continue;
      }
    }
  }

  if (!parsed) {
    const message =
      lastError instanceof Error
        ? lastError.message
        : "AI roast response could not be generated cleanly.";
    throw new AIError(
      `Failed to generate valid AI roast JSON: ${message}`,
      502
    );
  }

  const rawScores =
    typeof parsed.scores === "object" && parsed.scores !== null
      ? (parsed.scores as Record<string, unknown>)
      : {};

  const scores: RoastScores = {
    overall: clampScore(rawScores.overall, 62),
    codeQuality: clampScore(rawScores.codeQuality, 65),
    documentation: clampScore(rawScores.documentation, analysis.readmeCoverage),
    activity: clampScore(rawScores.activity, 58),
    originality: clampScore(rawScores.originality, 64),
  };

  return {
    headline:
      typeof parsed.headline === "string" && parsed.headline.trim()
        ? parsed.headline.trim()
        : `@${analysis.username} ships code held together by caffeine and hope`,
    roastText:
      typeof parsed.roastText === "string" && parsed.roastText.trim()
        ? parsed.roastText.trim()
        : `We inspected @${analysis.username}'s ${analysis.publicRepos} public repositories and ${analysis.totalStars} total stars. There's clear potential here—right next to a graveyard of unfinished side quests.`,
    personality:
      typeof parsed.personality === "string" && parsed.personality.trim()
        ? parsed.personality.trim()
        : "Chaos-Driven Builder",
    personalityTagline:
      typeof parsed.personalityTagline === "string" &&
      parsed.personalityTagline.trim()
        ? parsed.personalityTagline.trim()
        : "High ambition, selective documentation.",
    codingHabits: normalizeStringArray(parsed.codingHabits, [
      "Treats commit messages like private diary entries.",
      "Starts ambitious repos faster than finishing READMEs.",
      "Alternates between intense coding bursts and radio silence.",
    ]),
    strengths: normalizeStringArray(parsed.strengths, [
      `Active across ${Math.max(1, analysis.languages.length)} programming languages.`,
      `Maintains ${analysis.originalReposCount} original public repositories.`,
      "Consistent curiosity for exploring new tools and stacks.",
    ]),
    weaknesses: normalizeStringArray(parsed.weaknesses, [
      `README coverage sits at ${analysis.readmeCoverage}% across top repos.`,
      "Repository descriptions could better explain why projects matter.",
      "Some repositories look like weekend experiments awaiting polish.",
    ]),
    improvements: normalizeStringArray(parsed.improvements, [
      "Add crisp READMEs with screenshots and setup commands to pinned repos.",
      "Archive or polish half-finished experiment repositories.",
      "Write descriptive, conventional commit messages for future collaborators.",
    ]),
    scores,
    mode,
    generatedAt: new Date().toISOString(),
    modelUsed: model,
    cached: false,
  };
}
