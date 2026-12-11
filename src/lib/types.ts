export type RoastMode = "friendly" | "savage" | "senior" | "founder";

export interface RoastModeMeta {
  id: RoastMode;
  label: string;
  shortLabel: string;
  description: string;
  emoji: string;
  accentClass: string;
}

export const ROAST_MODES: RoastModeMeta[] = [
  {
    id: "savage",
    label: "Savage Roast",
    shortLabel: "Savage",
    description: "Brutally honest comedy roast of your repos & habits",
    emoji: "🔥",
    accentClass: "from-orange-500 to-rose-500",
  },
  {
    id: "friendly",
    label: "Friendly Roast",
    shortLabel: "Friendly",
    description: "Playful banter with warm developer encouragement",
    emoji: "😎",
    accentClass: "from-cyan-400 to-emerald-400",
  },
  {
    id: "senior",
    label: "Senior Engineer Roast",
    shortLabel: "Senior Eng",
    description: "Dry staff-engineer PR review on your architecture",
    emoji: "🧐",
    accentClass: "from-violet-400 to-indigo-400",
  },
  {
    id: "founder",
    label: "Startup Founder Roast",
    shortLabel: "Founder",
    description: "YC pitch critique on shipping speed & product sense",
    emoji: "🚀",
    accentClass: "from-amber-400 to-orange-500",
  },
];

export interface LanguageStat {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

export interface RepoSummary {
  name: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  hasReadme: boolean;
  pushedAt: string;
  isFork: boolean;
  htmlUrl: string;
}

export interface CommitPatternSummary {
  recentPushCount: number;
  sampleMessages: string[];
  peakHourWindowUtc: string;
  weekendRatio: number;
  lastActiveDaysAgo: number | null;
}

export interface GitHubAnalysis {
  username: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
  company: string | null;
  blog: string | null;
  htmlUrl: string;
  followers: number;
  following: number;
  publicRepos: number;
  originalReposCount: number;
  forkedReposCount: number;
  totalStars: number;
  totalForks: number;
  accountAgeYears: number;
  createdAt: string;
  hasProfileReadme: boolean;
  readmeCoverage: number;
  languages: LanguageStat[];
  topRepos: RepoSummary[];
  repoNames: string[];
  recentActivityCount: number;
  commitPatterns: CommitPatternSummary;
}

export interface RoastScores {
  overall: number;
  codeQuality: number;
  documentation: number;
  activity: number;
  originality: number;
}

export interface RoastOutput {
  headline: string;
  roastText: string;
  personality: string;
  personalityTagline: string;
  codingHabits: string[];
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  scores: RoastScores;
  mode: RoastMode;
  generatedAt: string;
  modelUsed: string;
  cached: boolean;
}

export interface RoastApiResponse {
  profile: GitHubAnalysis;
  roast: RoastOutput;
}
