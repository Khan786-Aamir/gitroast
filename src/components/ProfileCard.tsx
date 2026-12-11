import React from "react";
import Image from "next/image";
import {
  BookOpen,
  Building2,
  Calendar,
  ExternalLink,
  FolderGit2,
  GitFork,
  Link as LinkIcon,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { GitHubAnalysis } from "@/lib/types";

interface ProfileCardProps {
  profile: GitHubAnalysis;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const safeBlogUrl =
    profile.blog && profile.blog.trim()
      ? profile.blog.startsWith("http")
        ? profile.blog
        : `https://${profile.blog}`
      : null;

  return (
    <aside className="editorial-card rounded-3xl p-6">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-amber-200 bg-cream-50 shadow-sm">
          <Image
            src={profile.avatarUrl}
            alt={`${profile.username} GitHub avatar`}
            fill
            sizes="80px"
            className="object-cover"
            priority
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="truncate font-serif text-xl font-bold text-ink-900">
              {profile.name || profile.username}
            </h1>
            {profile.hasProfileReadme && (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                README ✓
              </span>
            )}
          </div>
          <a
            href={profile.htmlUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 inline-flex items-center gap-1 font-mono text-sm font-medium text-saffron-600 transition hover:text-saffron-700"
          >
            @{profile.username}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {profile.bio ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-700">
          {profile.bio}
        </p>
      ) : (
        <p className="mt-4 font-mono text-xs italic text-ink-500">
          No bio set — mysterious developer energy.
        </p>
      )}

      {/* Key Metrics Grid */}
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-amber-100 bg-cream-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-ink-500">
            <Users className="h-3.5 w-3.5 text-saffron-600" />
            Followers
          </div>
          <p className="mt-1 font-mono text-lg font-bold text-ink-900">
            {profile.followers.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-cream-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-ink-500">
            <FolderGit2 className="h-3.5 w-3.5 text-saffron-600" />
            Public Repos
          </div>
          <p className="mt-1 font-mono text-lg font-bold text-ink-900">
            {profile.publicRepos.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-cream-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-ink-500">
            <Star className="h-3.5 w-3.5 text-amber-500" />
            Total Stars
          </div>
          <p className="mt-1 font-mono text-lg font-bold text-ink-900">
            {profile.totalStars.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-cream-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-ink-500">
            <BookOpen className="h-3.5 w-3.5 text-saffron-600" />
            README Rate
          </div>
          <p className="mt-1 font-mono text-lg font-bold text-ink-900">
            {profile.readmeCoverage}%
          </p>
        </div>
      </div>

      {/* Main Languages Pill List */}
      {profile.languages.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-500">
            Top Languages
          </p>
          <div className="flex flex-wrap gap-1.5">
            {profile.languages.slice(0, 4).map((lang) => (
              <span
                key={lang.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200/70 bg-cream-50 px-2.5 py-1 text-xs font-medium text-ink-700"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                {lang.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Metadata details */}
      <div className="mt-5 space-y-2 border-t border-amber-100 pt-4 text-xs text-ink-500">
        {profile.company && (
          <div className="flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-stone-400" />
            <span className="truncate">{profile.company}</span>
          </div>
        )}
        {profile.location && (
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-stone-400" />
            <span className="truncate">{profile.location}</span>
          </div>
        )}
        {safeBlogUrl && (
          <div className="flex items-center gap-2">
            <LinkIcon className="h-3.5 w-3.5 shrink-0 text-stone-400" />
            <a
              href={safeBlogUrl}
              target="_blank"
              rel="noreferrer"
              className="truncate text-saffron-600 hover:underline"
            >
              {profile.blog}
            </a>
          </div>
        )}
        <div className="flex items-center gap-2">
          <GitFork className="h-3.5 w-3.5 shrink-0 text-stone-400" />
          <span>
            {profile.originalReposCount} original · {profile.forkedReposCount}{" "}
            forks
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-stone-400" />
          <span>{profile.accountAgeYears} yrs on GitHub</span>
        </div>
      </div>
    </aside>
  );
}
