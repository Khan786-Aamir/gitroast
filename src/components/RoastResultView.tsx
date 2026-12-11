"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  BookOpen,
  GitFork,
  RefreshCw,
  Star,
} from "lucide-react";
import { ROAST_MODES, RoastApiResponse, RoastMode } from "@/lib/types";
import { ErrorState } from "./ErrorState";
import { LanguageChart } from "./LanguageChart";
import { LoadingSkeleton } from "./LoadingSkeleton";
import { ProfileCard } from "./ProfileCard";
import { RoastCard } from "./RoastCard";
import { ScoreCard } from "./ScoreCard";
import { ShareButton } from "./ShareButton";
import { useToast } from "./ToastProvider";

interface RoastResultViewProps {
  username: string;
  initialMode: RoastMode;
}

export function RoastResultView({
  username,
  initialMode,
}: RoastResultViewProps) {
  const { showToast } = useToast();
  const [mode, setMode] = useState<RoastMode>(initialMode);
  const [data, setData] = useState<RoastApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [switchingMode, setSwitchingMode] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const clientCacheRef = useRef<Partial<Record<RoastMode, RoastApiResponse>>>(
    {}
  );

  const fetchRoast = useCallback(
    async (targetMode: RoastMode, refresh = false) => {
      if (!refresh && clientCacheRef.current[targetMode]) {
        setData(clientCacheRef.current[targetMode] ?? null);
        setError(null);
        setLoading(false);
        return;
      }

      if (data && !refresh) {
        setSwitchingMode(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const res = await fetch("/api/roast", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            mode: targetMode,
            refresh,
          }),
        });

        const json = (await res.json()) as RoastApiResponse & { error?: string };

        if (!res.ok) {
          throw new Error(
            json.error || `Request failed with status ${res.status}`
          );
        }

        clientCacheRef.current[targetMode] = json;
        setData(json);
        if (refresh) {
          showToast("Fresh roast generated!", "success");
        }
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while roasting this GitHub profile.";
        setError(message);
        if (data) {
          showToast(message, "error");
        }
      } finally {
        setLoading(false);
        setSwitchingMode(false);
      }
    },
    [username, data, showToast]
  );

  useEffect(() => {
    clientCacheRef.current = {};
    void fetchRoast(initialMode);
    // Only re-run when username changes; mode switching is handled explicitly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const handleModeChange = (nextMode: RoastMode) => {
    if (nextMode === mode && !error) return;
    setMode(nextMode);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("mode", nextMode);
      window.history.replaceState({}, "", url.toString());
    }
    void fetchRoast(nextMode);
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error && !data) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          void fetchRoast(mode, true);
        }}
      />
    );
  }

  if (!data) {
    return (
      <ErrorState
        message="No roast data was returned for this user."
        onRetry={() => {
          void fetchRoast(mode, true);
        }}
      />
    );
  }

  const { profile, roast } = data;

  return (
    <div className="space-y-6">
      {/* Top Action & Roast Mode Bar */}
      <div className="editorial-card flex flex-col justify-between gap-4 rounded-3xl p-4 sm:p-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="mr-1 inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-cream-50 px-3 py-2 text-xs font-medium text-ink-700 transition hover:bg-cream-200/70 hover:text-ink-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            New Search
          </Link>

          {ROAST_MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                disabled={switchingMode}
                onClick={() => handleModeChange(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-saffron-500/50 bg-cream-200 text-saffron-700 shadow-sm"
                    : "border-amber-200/70 bg-white text-ink-700 hover:border-saffron-400 hover:text-ink-900"
                } disabled:opacity-60`}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={switchingMode}
            onClick={() => void fetchRoast(mode, true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink-700 shadow-sm transition hover:border-saffron-400 hover:bg-cream-50 hover:text-ink-900 disabled:opacity-50"
            title="Generate a fresh roast"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${switchingMode ? "animate-spin" : ""}`}
            />
            Re-roast
          </button>

          <ShareButton profile={profile} roast={roast} />
        </div>
      </div>

      {/* Main Responsive Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Profile + Score + Language Chart */}
        <div className="space-y-6 lg:col-span-4">
          <ProfileCard profile={profile} />
          <ScoreCard scores={roast.scores} />
          <LanguageChart languages={profile.languages} />
        </div>

        {/* Right Column: AI Roast + Inspected Repo Evidence */}
        <div className="space-y-6 lg:col-span-8">
          <div
            className={`transition-opacity duration-200 ${
              switchingMode ? "pointer-events-none opacity-60" : "opacity-100"
            }`}
          >
            <RoastCard username={profile.username} roast={roast} />
          </div>

          {/* Activity & Inspected Repositories */}
          <section className="editorial-card rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-saffron-600" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
                  GitHub Evidence Analyzed
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-500">
                Peak Activity: {profile.commitPatterns.peakHourWindowUtc} ·{" "}
                {profile.commitPatterns.weekendRatio}% weekend
              </span>
            </div>

            {profile.topRepos.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-amber-200 bg-cream-50 p-6 text-center text-sm text-ink-500">
                This profile has zero public repositories—nothing to hide behind
                except empty commit graphs!
              </div>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {profile.topRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl border border-amber-200/70 bg-cream-50 p-4 transition hover:border-saffron-400 hover:bg-cream-200/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-sm font-semibold text-ink-900 group-hover:text-saffron-700">
                        {repo.name}
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                          repo.hasReadme
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        <BookOpen className="mr-1 inline h-2.5 w-2.5" />
                        {repo.hasReadme ? "README" : "No README"}
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-xs text-ink-500">
                      {repo.description || "No repository description provided."}
                    </p>

                    <div className="mt-3 flex items-center gap-4 font-mono text-[11px] text-ink-500">
                      <span>{repo.language ?? "Plain"}</span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-500" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3 text-stone-400" />
                        {repo.forks}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
