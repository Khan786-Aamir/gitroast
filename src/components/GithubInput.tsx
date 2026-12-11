"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Flame, Loader2 } from "lucide-react";
import { normalizeGithubUsername } from "@/lib/github";
import { ROAST_MODES, RoastMode } from "@/lib/types";
import { GitHubIcon } from "./GitHubIcon";

interface GithubInputProps {
  initialUsername?: string;
  initialMode?: RoastMode;
  showModeSelector?: boolean;
  compact?: boolean;
}

const SAMPLE_PROFILES = ["torvalds", "gaearon", "sindresorhus", "shadcn"];

export function GithubInput({
  initialUsername = "",
  initialMode = "savage",
  showModeSelector = true,
  compact = false,
}: GithubInputProps) {
  const router = useRouter();
  const [inputValue, setInputValue] = useState(initialUsername);
  const [selectedMode, setSelectedMode] = useState<RoastMode>(initialMode);
  const [error, setError] = useState<string | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeGithubUsername(inputValue);

    if (!cleaned) {
      setError("Enter a GitHub username (e.g. torvalds or octocat).");
      return;
    }

    if (!/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(cleaned)) {
      setError(
        "Invalid GitHub username format. Use letters, numbers, or single hyphens."
      );
      return;
    }

    setError(null);
    setIsNavigating(true);
    router.push(`/u/${encodeURIComponent(cleaned)}?mode=${selectedMode}`);
  };

  const handleSampleClick = (sample: string) => {
    setInputValue(sample);
    setError(null);
    setIsNavigating(true);
    router.push(`/u/${encodeURIComponent(sample)}?mode=${selectedMode}`);
  };

  return (
    <div id="roast-input" className="w-full">
      <form onSubmit={handleSubmit} className="w-full">
        <div className="group relative rounded-2xl border border-amber-200 bg-white p-1.5 shadow-[0_14px_38px_-14px_rgba(185,112,23,0.22)] transition focus-within:border-saffron-500 focus-within:ring-4 focus-within:ring-cream-200">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex flex-1 items-center">
              <GitHubIcon className="pointer-events-none absolute left-4 h-5 w-5 text-stone-400 transition group-focus-within:text-saffron-500" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter GitHub username (e.g. octocat)"
                aria-label="GitHub username"
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent py-3.5 pl-12 pr-4 font-mono text-sm text-ink-900 placeholder:font-sans placeholder:text-stone-400 focus:outline-none sm:text-base"
              />
            </div>

            <button
              type="submit"
              disabled={isNavigating}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-saffron-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-saffron-500/25 transition-all duration-200 hover:bg-saffron-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isNavigating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Roasting...
                </>
              ) : (
                <>
                  <Flame className="h-4 w-4" />
                  Roast Profile
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-2.5 text-left text-xs font-medium text-red-600">
            {error}
          </p>
        )}
      </form>

      {showModeSelector && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {ROAST_MODES.map((mode) => {
            const active = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setSelectedMode(mode.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-saffron-500/50 bg-cream-200 text-saffron-700 shadow-sm"
                    : "border-amber-200/80 bg-white text-ink-700 hover:border-saffron-400 hover:text-ink-900"
                }`}
              >
                <span>{mode.emoji}</span>
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {!compact && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-ink-500">
          <span>Try roasting:</span>
          {SAMPLE_PROFILES.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => handleSampleClick(sample)}
              className="rounded-lg border border-amber-200/80 bg-white px-2.5 py-1 font-mono text-[11px] text-ink-700 transition hover:border-saffron-400 hover:bg-cream-200/60 hover:text-saffron-700"
            >
              @{sample}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
