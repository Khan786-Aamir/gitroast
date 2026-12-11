import React from "react";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  Flame,
  Lightbulb,
  Terminal,
} from "lucide-react";
import { ROAST_MODES, RoastOutput } from "@/lib/types";

interface RoastCardProps {
  username: string;
  roast: RoastOutput;
}

export function RoastCard({ username, roast }: RoastCardProps) {
  const modeMeta =
    ROAST_MODES.find((m) => m.id === roast.mode) ?? ROAST_MODES[0];

  const paragraphs = roast.roastText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Main Roast Verdict Card */}
      <article className="editorial-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-saffron-400 via-saffron-500 to-saffron-600" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-saffron-500/25 bg-cream-200 px-3.5 py-1 text-xs font-semibold text-saffron-700">
            <span>{modeMeta.emoji}</span>
            <span>{modeMeta.label}</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-ink-500">
            <span className="rounded-md border border-amber-200/80 bg-cream-50 px-2 py-0.5">
              {roast.modelUsed}
            </span>
            {roast.cached && (
              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-emerald-700">
                Cached
              </span>
            )}
          </div>
        </div>

        <h2 className="mt-5 font-serif text-2xl font-bold leading-snug tracking-tight text-ink-900 sm:text-3xl">
          “{roast.headline}”
        </h2>

        {/* Developer Personality Pill */}
        <div className="mt-5 flex flex-col gap-1 rounded-2xl border border-amber-200/80 bg-cream-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Brain className="h-5 w-5 shrink-0 text-saffron-600" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-saffron-700">
                Developer Personality
              </p>
              <p className="font-serif text-base font-bold text-ink-900">
                {roast.personality}
              </p>
            </div>
          </div>
          <p className="text-xs text-ink-700 sm:max-w-xs sm:text-right">
            {roast.personalityTagline}
          </p>
        </div>

        {/* Roast Body */}
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-700 sm:text-base">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-amber-100 pt-4 font-mono text-[11px] text-ink-500">
          <span className="inline-flex items-center gap-1.5">
            <Flame className="h-3.5 w-3.5 text-saffron-600" />
            Roasted @{username}
          </span>
          <span>
            {new Date(roast.generatedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </article>

      {/* Insights 2x2 Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Coding Habits */}
        <section className="editorial-card rounded-2xl p-5">
          <div className="mb-3 flex items-center gap-2">
            <Terminal className="h-4 w-4 text-saffron-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
              Coding Habits
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-ink-700">
            {roast.codingHabits.map((habit, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" />
                <span>{habit}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Strengths */}
        <section className="editorial-card rounded-2xl p-5">
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
              Strengths
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-ink-700">
            {roast.strengths.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Weaknesses */}
        <section className="editorial-card rounded-2xl p-5">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
              Weaknesses
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-ink-700">
            {roast.weaknesses.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Improvement Suggestions */}
        <section className="editorial-card rounded-2xl p-5">
          <div className="mb-3 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
              How To Level Up
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-ink-700">
            {roast.improvements.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
