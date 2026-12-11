import { Octokit } from "octokit";
import {
  CommitPatternSummary,
  GitHubAnalysis,
  LanguageStat,
  RepoSummary,
} from "./types";

const GITHUB_USERNAME_REGEX = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Dockerfile: "#384d54",
  Jupyter: "#DA5B0B",
  "Jupyter Notebook": "#DA5B0B",
  Lua: "#000080",
  Zig: "#ec915c",
  Elixir: "#6e4a7e",
};

const FALLBACK_COLORS = [
  "#22d3ee",
  "#a855f7",
  "#f97316",
  "#10b981",
  "#f43f5e",
  "#eab308",
];

export class GitHubError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = "GitHubError";
    this.statusCode = statusCode;
  }
}

export function normalizeGithubUsername(rawInput: string): string {
  let value = rawInput.trim();

  // Support pasting full github.com URLs
  value = value.replace(/^https?:\/\/(www\.)?github\.com\//i, "");
  value = value.replace(/^@+/, "");
  value = value.split(/[/?#]/)[0] ?? "";

  return value.trim();
}

export function validateGithubUsername(rawInput: string): {
  valid: boolean;
  username: string;
  error?: string;
} {
  const username = normalizeGithubUsername(rawInput);

  if (!username) {
    return {
      valid: false,
      username: "",
      error: "Please enter a GitHub username.",
    };
  }

  if (!GITHUB_USERNAME_REGEX.test(username)) {
    return {
      valid: false,
      username,
      error:
        "Invalid GitHub username. Usernames may only contain alphanumeric characters or single hyphens (max 39 chars).",
    };
  }

  return { valid: true, username };
}

function getOctokit(): Octokit {
  const token = process.env.GITHUB_TOKEN?.trim();
  return new Octokit({
    auth: token || undefined,
    userAgent: "GitRoast-App/1.0",
  });
}

function getLanguageColor(language: string, index: number): string {
  return (
    LANGUAGE_COLORS[language] ??
    FALLBACK_COLORS[index % FALLBACK_COLORS.length] ??
    "#22d3ee"
  );
}

async function checkRepoHasReadme(
  octokit: Octokit,
  owner: string,
  repo: string
): Promise<boolean> {
  try {
    await octokit.rest.repos.getReadme({ owner, repo });
    return true;
  } catch {
    return false;
  }
}

interface PushCommitPayload {
  message?: string;
}

interface EventItem {
  type?: string | null;
  created_at?: string | null;
  payload?: {
    commits?: PushCommitPayload[];
  };
}

function analyzeEvents(events: EventItem[]): {
  recentActivityCount: number;
  commitPatterns: CommitPatternSummary;
} {
  const pushEvents = events.filter((e) => e.type === "PushEvent");
  const sampleMessages: string[] = [];
  const seenMessages = new Set<string>();
  const hourCounts = new Array<number>(24).fill(0);
  let weekendEvents = 0;
  let datedEvents = 0;

  for (const event of events) {
    if (event.created_at) {
      const date = new Date(event.created_at);
      if (!Number.isNaN(date.getTime())) {
        datedEvents += 1;
        const hour = date.getUTCHours();
        hourCounts[hour] = (hourCounts[hour] ?? 0) + 1;
        const day = date.getUTCDay();
        if (day === 0 || day === 6) {
          weekendEvents += 1;
        }
      }
    }

    if (event.type === "PushEvent" && Array.isArray(event.payload?.commits)) {
      for (const commit of event.payload.commits) {
        const firstLine = commit.message?.split("\n")[0]?.trim();
        if (firstLine && !seenMessages.has(firstLine) && sampleMessages.length < 12) {
          seenMessages.add(firstLine);
          sampleMessages.push(firstLine.slice(0, 80));
        }
      }
    }
  }

  let peakHour = 0;
  let peakCount = -1;
  hourCounts.forEach((count, hour) => {
    if (count > peakCount) {
      peakCount = count;
      peakHour = hour;
    }
  });

  const peakHourEnd = (peakHour + 3) % 24;
  const peakHourWindowUtc =
    datedEvents > 0
      ? `${String(peakHour).padStart(2, "0")}:00–${String(peakHourEnd).padStart(2, "0")}:00 UTC`
      : "No recent event timestamps";

  const weekendRatio =
    datedEvents > 0 ? Math.round((weekendEvents / datedEvents) * 100) : 0;

  let lastActiveDaysAgo: number | null = null;
  const latestDateStr = events[0]?.created_at;
  if (latestDateStr) {
    const latestMs = new Date(latestDateStr).getTime();
    if (!Number.isNaN(latestMs)) {
      lastActiveDaysAgo = Math.max(
        0,
        Math.floor((Date.now() - latestMs) / (1000 * 60 * 60 * 24))
      );
    }
  }

  return {
    recentActivityCount: events.length,
    commitPatterns: {
      recentPushCount: pushEvents.length,
      sampleMessages,
      peakHourWindowUtc,
      weekendRatio,
      lastActiveDaysAgo,
    },
  };
}

export async function fetchGitHubAnalysis(
  rawUsername: string
): Promise<GitHubAnalysis> {
  const validation = validateGithubUsername(rawUsername);
  if (!validation.valid) {
    throw new GitHubError(validation.error ?? "Invalid GitHub username.", 400);
  }

  const octokit = getOctokit();
  const username = validation.username;

  let userData;
  try {
    const response = await octokit.rest.users.getByUsername({ username });
    userData = response.data;
  } catch (error: unknown) {
    const status =
      typeof error === "object" && error !== null && "status" in error
        ? Number((error as { status: unknown }).status)
        : 500;

    if (status === 404) {
      throw new GitHubError(
        `GitHub user "@${username}" was not found. Check the spelling and try again.`,
        404
      );
    }
    if (status === 403 || status === 429) {
      throw new GitHubError(
        "GitHub API rate limit reached. Add a GITHUB_TOKEN on the server or try again shortly.",
        429
      );
    }
    throw new GitHubError(
      "Unable to reach GitHub API right now. Please try again in a moment.",
      502
    );
  }

  // Fetch public repositories and public activity in parallel
  const [reposResult, eventsResult] = await Promise.allSettled([
    octokit.rest.repos.listForUser({
      username: userData.login,
      sort: "updated",
      per_page: 100,
      type: "owner",
    }),
    octokit.rest.activity.listPublicEventsForUser({
      username: userData.login,
      per_page: 50,
    }),
  ]);

  if (reposResult.status === "rejected") {
    throw new GitHubError(
      "Failed to fetch public repositories from GitHub.",
      502
    );
  }

  const repos = reposResult.value.data;
  const events: EventItem[] =
    eventsResult.status === "fulfilled"
      ? (eventsResult.value.data as unknown as EventItem[])
      : [];

  const originalRepos = repos.filter((r) => !r.fork);
  const forkedReposCount = repos.length - originalRepos.length;

  let totalStars = 0;
  let totalForks = 0;
  const langCounts = new Map<string, number>();

  for (const repo of repos) {
    totalStars += repo.stargazers_count ?? 0;
    totalForks += repo.forks_count ?? 0;
    if (repo.language) {
      langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
    }
  }

  const totalLangRepos = Array.from(langCounts.values()).reduce(
    (sum, n) => sum + n,
    0
  );

  const languages: LanguageStat[] = Array.from(langCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count], idx) => ({
      name,
      count,
      percentage:
        totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
      color: getLanguageColor(name, idx),
    }));

  // Rank top repos prioritizing original repos and star count, then recency
  const rankedRepos = [...repos]
    .sort((a, b) => {
      if (a.fork !== b.fork) return a.fork ? 1 : -1;
      const starDiff = (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0);
      if (starDiff !== 0) return starDiff;
      return (
        new Date(b.pushed_at ?? 0).getTime() -
        new Date(a.pushed_at ?? 0).getTime()
      );
    })
    .slice(0, 6);

  // Check README presence for top 6 repos + profile README (username/username)
  const [hasProfileReadme, ...readmeResults] = await Promise.all([
    checkRepoHasReadme(octokit, userData.login, userData.login),
    ...rankedRepos.map((repo) =>
      checkRepoHasReadme(octokit, userData.login, repo.name)
    ),
  ]);

  const topRepos: RepoSummary[] = rankedRepos.map((repo, idx) => ({
    name: repo.name,
    description: repo.description,
    stars: repo.stargazers_count ?? 0,
    forks: repo.forks_count ?? 0,
    language: repo.language ?? null,
    hasReadme: Boolean(readmeResults[idx]),
    pushedAt: repo.pushed_at ?? repo.updated_at ?? new Date().toISOString(),
    isFork: Boolean(repo.fork),
    htmlUrl: repo.html_url,
  }));

  const originalTopRepos = topRepos.filter((r) => !r.isFork);
  const readmePool = originalTopRepos.length > 0 ? originalTopRepos : topRepos;
  const readmeCoverage =
    readmePool.length > 0
      ? Math.round(
          (readmePool.filter((r) => r.hasReadme).length / readmePool.length) *
            100
        )
      : 0;

  const { recentActivityCount, commitPatterns } = analyzeEvents(events);

  const createdMs = new Date(userData.created_at).getTime();
  const accountAgeYears = Number.isNaN(createdMs)
    ? 0
    : Math.max(
        0,
        Number(((Date.now() - createdMs) / (1000 * 60 * 60 * 24 * 365.25)).toFixed(1))
      );

  return {
    username: userData.login,
    name: userData.name ?? null,
    avatarUrl: userData.avatar_url,
    bio: userData.bio ?? null,
    location: userData.location ?? null,
    company: userData.company ?? null,
    blog: userData.blog ?? null,
    htmlUrl: userData.html_url,
    followers: userData.followers ?? 0,
    following: userData.following ?? 0,
    publicRepos: userData.public_repos ?? repos.length,
    originalReposCount: originalRepos.length,
    forkedReposCount,
    totalStars,
    totalForks,
    accountAgeYears,
    createdAt: userData.created_at,
    hasProfileReadme,
    readmeCoverage,
    languages,
    topRepos,
    repoNames: repos.slice(0, 25).map((r) => r.name),
    recentActivityCount,
    commitPatterns,
  };
}
