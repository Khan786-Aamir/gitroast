import { GitHubAnalysis, RoastMode } from "./types";

const MODE_INSTRUCTIONS: Record<RoastMode, string> = {
  friendly:
    "Friendly Roast: Playful, warm developer banter poking fun at their repos and habits, ending encouragingly.",
  savage:
    "Savage Roast: Brutally funny tech-comedy roast of their repo names, missing READMEs, abandoned projects, and commit habits. Only roast code/habits, never personal traits.",
  senior:
    "Senior Engineer Roast: Dry, deadpan Staff Engineer PR review critiquing architecture, fork ratios, missing docs, and vague commits.",
  founder:
    "Startup Founder Roast: Caffeinated YC founder roasting their shipping speed, stars-to-product ratio, and side-project distraction.",
};

export function buildSystemPrompt(mode: RoastMode): string {
  return `You are GitRoast AI. ${MODE_INSTRUCTIONS[mode]}

Return ONLY a valid compact JSON object (no markdown, no extra text) with this exact shape:
{
  "headline": "6-10 word punchy roast headline",
  "roastText": "2 short paragraphs (80-120 words total) citing their real repos, languages, and habits",
  "personality": "2-4 word developer archetype",
  "personalityTagline": "1 short sentence describing their style",
  "codingHabits": ["3 short observations, <=12 words each"],
  "strengths": ["3 real strengths, <=12 words each"],
  "weaknesses": ["3 witty weaknesses, <=12 words each"],
  "improvements": ["3 actionable tips, <=12 words each"],
  "scores": {
    "overall": 0,
    "codeQuality": 0,
    "documentation": 0,
    "activity": 0,
    "originality": 0
  }
}

Rules:
- All 5 scores must be integers from 0 to 100.
- Keep every string concise and never use unescaped double quotes inside JSON values.
- Only reference repo names, languages, and commits present in the input.`;
}

function truncate(text: string | null | undefined, maxLen: number): string {
  if (!text) return "";
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean;
}

export function buildUserPrompt(analysis: GitHubAnalysis): string {
  const topReposFormatted =
    analysis.topRepos.length > 0
      ? analysis.topRepos
          .slice(0, 5)
          .map((r) => {
            const desc = truncate(r.description, 50);
            return `- ${r.name} (${r.language ?? "None"}, ★${r.stars}, forks:${r.forks}, README:${r.hasReadme ? "yes" : "no"}, fork:${r.isFork ? "yes" : "no"})${desc ? `: ${desc}` : ""}`;
          })
          .join("\n")
      : "None";

  const languagesFormatted =
    analysis.languages.length > 0
      ? analysis.languages
          .slice(0, 4)
          .map((l) => `${l.name} ${l.percentage}%`)
          .join(", ")
      : "None";

  const commitSamples =
    analysis.commitPatterns.sampleMessages.length > 0
      ? analysis.commitPatterns.sampleMessages
          .slice(0, 5)
          .map((m) => truncate(m, 45))
          .join(" | ")
      : "None";

  const repoList = analysis.repoNames.slice(0, 10).join(", ") || "None";

  return `Roast @${analysis.username}:
Name: ${analysis.name ?? "Unset"} | Bio: ${truncate(analysis.bio, 90) || "None"}
Age: ${analysis.accountAgeYears}y | Followers: ${analysis.followers} | Repos: ${analysis.publicRepos} (${analysis.originalReposCount} orig, ${analysis.forkedReposCount} forks)
Stars: ${analysis.totalStars} | Forks: ${analysis.totalForks} | Profile README: ${analysis.hasProfileReadme ? "Yes" : "No"} | Repo READMEs: ${analysis.readmeCoverage}%
Languages: ${languagesFormatted}
Recent Events: ${analysis.recentActivityCount} | Pushes: ${analysis.commitPatterns.recentPushCount} | Peak UTC: ${analysis.commitPatterns.peakHourWindowUtc} | Weekend: ${analysis.commitPatterns.weekendRatio}%
Commits: ${commitSamples}
Repo Names: ${repoList}
Top Repos:
${topReposFormatted}`;
}
