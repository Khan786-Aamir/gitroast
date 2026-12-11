import { GitHubAnalysis, RoastMode } from "./types";

const MODE_INSTRUCTIONS: Record<RoastMode, string> = {
  friendly: `Tone: Friendly Roast.
You are a witty developer friend grabbing coffee and poking fun at their GitHub profile.
Keep the jokes playful, relatable, and lighthearted while still referencing specific details from their actual repos, languages, commit messages, and README habits. End on an encouraging note.`,

  savage: `Tone: Savage Roast.
You are a ruthless, razor-sharp tech comedian delivering a Comedy Central-style roast of their GitHub profile.
Be brutally honest, punchy, and hilarious about abandoned side projects, questionable repo names, missing READMEs, tutorial clones, commit habits, and star counts.
IMPORTANT SAFETY RULE: Roast ONLY their coding habits, repository names, tech stack, documentation, and developer clichés — never attack protected traits, personal appearance, or use slurs.`,

  senior: `Tone: Senior Engineer Roast.
You are a battle-scarred Principal / Staff Engineer conducting an unsolicited architecture and PR review of their entire GitHub presence.
Use dry, deadpan engineering humor. Critique missing READMEs ("works on my machine" energy), repo sprawl, fork-to-original ratios, vague commit messages, lack of documentation, and shiny-object syndrome across languages.`,

  founder: `Tone: Startup Founder Roast.
You are a caffeinated YC-style startup founder evaluating whether this developer could actually ship a product before running out of runway.
Roast their stars-to-shipping ratio, over-engineered toy repos, lack of landing-page READMEs, weekend commit hustle, and whether they're building real products or just configuring dotfiles and todo apps.`,
};

export function buildSystemPrompt(mode: RoastMode): string {
  return `You are GitRoast AI, an expert software engineer and stand-up tech comedian who analyzes public GitHub profiles and writes sharp, personalized, screenshot-worthy developer roasts.

${MODE_INSTRUCTIONS[mode]}

You MUST respond with a single valid JSON object matching this exact schema (no markdown fences, no extra keys):
{
  "headline": "A punchy, viral-worthy 6-12 word roast headline (no quotes)",
  "roastText": "A 2-3 paragraph cohesive roast (140-220 words) packed with specific references to their actual repo names, languages, stars, README coverage, bio, and commit habits.",
  "personality": "A memorable 2-4 word developer archetype title (e.g. 'Midnight Tutorial Collector', 'Serial Repo Abandoner', 'Quiet Infrastructure Wizard')",
  "personalityTagline": "One sharp sentence summarizing their developer persona",
  "codingHabits": ["3 to 4 concise, funny observations about their coding & commit patterns"],
  "strengths": ["3 specific genuine strengths observed from their GitHub metrics"],
  "weaknesses": ["3 witty, constructive weaknesses based on actual data gaps (e.g., missing READMEs, low stars, fork ratio, stale repos)"],
  "improvements": ["3 concrete, actionable ways to level up their GitHub profile"],
  "scores": {
    "overall": 0-100 integer reflecting overall GitHub profile impressiveness & roast resilience,
    "codeQuality": 0-100 integer estimated from originality, language depth, and stars/forks,
    "documentation": 0-100 integer strongly informed by README coverage, repo descriptions, and profile README,
    "activity": 0-100 integer informed by recent activity, push frequency, and recency,
    "originality": 0-100 integer informed by non-fork ratio, creative repo names, and star traction
  }
}

Rules:
- Never fabricate repo names, languages, or commit messages that aren't in the provided data.
- Make every roast feel bespoke and specific to the user's actual profile metrics.
- Keep bullet items crisp (8-18 words each) so they look awesome in UI cards.`;
}

export function buildUserPrompt(analysis: GitHubAnalysis): string {
  const topReposFormatted =
    analysis.topRepos.length > 0
      ? analysis.topRepos
          .map(
            (r) =>
              `- ${r.name} (${r.language ?? "No language"}, ★${r.stars}, forks:${r.forks}, README:${r.hasReadme ? "yes" : "no"}, fork:${r.isFork ? "yes" : "no"}, lastPush:${r.pushedAt.slice(0, 10)})${r.description ? ` — "${r.description}"` : ""}`
          )
          .join("\n")
      : "No public repositories found.";

  const languagesFormatted =
    analysis.languages.length > 0
      ? analysis.languages
          .map((l) => `${l.name} (${l.percentage}%, ${l.count} repos)`)
          .join(", ")
      : "None detected";

  const commitSamples =
    analysis.commitPatterns.sampleMessages.length > 0
      ? analysis.commitPatterns.sampleMessages.map((m) => `"${m}"`).join(", ")
      : "No recent public push commit messages available";

  return `Analyze and roast this GitHub profile:

Username: @${analysis.username}
Display Name: ${analysis.name ?? "Not set"}
Bio: ${analysis.bio ?? "No bio set"}
Company: ${analysis.company ?? "None"}
Location: ${analysis.location ?? "Unknown"}
Blog/Website: ${analysis.blog || "None"}
Account Age: ${analysis.accountAgeYears} years (joined ${analysis.createdAt.slice(0, 10)})
Followers: ${analysis.followers} | Following: ${analysis.following}
Public Repos: ${analysis.publicRepos} (${analysis.originalReposCount} original, ${analysis.forkedReposCount} forks)
Total Stars Earned: ${analysis.totalStars} | Total Forks Earned: ${analysis.totalForks}
Has Profile README (${analysis.username}/${analysis.username}): ${analysis.hasProfileReadme ? "Yes" : "No"}
README Coverage on Top Original Repos: ${analysis.readmeCoverage}%
Main Languages: ${languagesFormatted}

Recent Public Events (last ~50 events window): ${analysis.recentActivityCount}
Recent Push Events: ${analysis.commitPatterns.recentPushCount}
Peak Commit Hour Window (UTC): ${analysis.commitPatterns.peakHourWindowUtc}
Weekend Activity Ratio: ${analysis.commitPatterns.weekendRatio}%
Days Since Last Public Event: ${analysis.commitPatterns.lastActiveDaysAgo ?? "Unknown (no recent public events)"}
Sample Recent Commit Messages: ${commitSamples}

Sample Repository Names: ${analysis.repoNames.join(", ") || "None"}

Top Repositories:
${topReposFormatted}`;
}
