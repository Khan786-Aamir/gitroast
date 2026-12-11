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
    .slice(0, 5);
  return cleaned.length > 0 ? cleaned : fallback;
}

function sanitizeJsonText(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

export function getGroqModel(): string {
  return process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile";
}

export async function generateRoast(
  analysis: GitHubAnalysis,
  mode: RoastMode
): Promise<RoastOutput> {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    throw new AIError(
      "GROQ_API_KEY is not configured. Please add your Groq API key in .env.local.",
      503
    );
  }

  const groq = new Groq({ apiKey });
  const model = getGroqModel();

  let rawContent: string | null = null;

  try {
    const completion = await groq.chat.completions.create({
      model,
      temperature: mode === "senior" ? 0.7 : 0.88,
      max_tokens: 1100,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: buildSystemPrompt(mode) },
        { role: "user", content: buildUserPrompt(analysis) },
      ],
    });

    rawContent = completion.choices[0]?.message?.content ?? null;
  } catch (error: unknown) {
    const status =
      typeof error === "object" && error !== null && "status" in error
        ? Number((error as { status: unknown }).status)
        : 502;
    const message =
      error instanceof Error ? error.message : "Groq API request failed.";

    if (status === 401) {
      throw new AIError("Invalid GROQ_API_KEY configured on the server.", 502);
    }
    if (status === 429) {
      throw new AIError(
        "AI roast engine is temporarily busy (Groq rate limit). Please retry in a few seconds.",
        429
      );
    }
    throw new AIError(`Failed to generate AI roast: ${message}`, 502);
  }

  if (!rawContent) {
    throw new AIError("Groq returned an empty response.", 502);
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(sanitizeJsonText(rawContent)) as Record<string, unknown>;
  } catch {
    throw new AIError(
      "AI roast response could not be parsed cleanly. Please try again.",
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
