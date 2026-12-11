import React from "react";
import Link from "next/link";
import { Flame, GitBranch, Sparkles, Star } from "lucide-react";
import { GithubInput } from "./GithubInput";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-14 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-saffron-500/25 bg-cream-200/90 px-4 py-1.5 text-xs font-medium text-saffron-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-saffron-600" />
            <span>Powered by GitHub REST API + Groq AI</span>
          </div>

          <h1 className="font-serif text-4xl font-bold tracking-tight text-ink-900 sm:text-6xl sm:leading-[1.12]">
            Your GitHub Profile Deserves{" "}
            <span className="text-gradient-saffron">A Roast</span>{" "}
            <span aria-hidden="true">🔥</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-700 sm:text-xl">
            AI analyzes your coding habits and gives you a brutally honest
            developer roast.
          </p>

          <div className="mx-auto mt-9 max-w-2xl">
            <GithubInput />
          </div>
        </div>

        {/* Example Roast Preview Card (Clean Editorial Window Style) */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="mb-3 flex items-center justify-between px-1 text-xs text-ink-500">
            <span className="font-mono font-medium">
              Sample Roast Dispatch
            </span>
            <Link
              href="/u/torvalds"
              className="font-semibold text-saffron-600 transition hover:text-saffron-700"
            >
              Run live on @torvalds →
            </Link>
          </div>

          <div className="editorial-card overflow-hidden rounded-3xl">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-amber-200/60 bg-cream-50 px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-[11px] text-ink-500">
                gitroast.app/u/alex-ships-sometimes
              </span>
              <span className="rounded-full bg-cream-200 px-2.5 py-0.5 text-[11px] font-semibold text-saffron-700">
                🔥 Savage Mode
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-5 border-b border-amber-100 pb-6 md:flex-row md:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-200 bg-cream-200/70 font-mono text-xl font-bold text-saffron-700">
                    {"</>"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-lg font-bold text-ink-900">
                        @alex-ships-sometimes
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-500">
                      Archetype:{" "}
                      <span className="font-semibold text-saffron-700">
                        Midnight Framework Collector
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-4 font-mono text-xs text-ink-500">
                    <span className="inline-flex items-center gap-1">
                      <GitBranch className="h-3.5 w-3.5 text-saffron-600" />
                      42 repos
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-amber-500" />
                      19 stars
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl border border-saffron-500/30 bg-cream-200 px-4 py-2">
                    <Flame className="h-4 w-4 text-saffron-600" />
                    <span className="font-mono text-lg font-extrabold text-saffron-700">
                      61
                    </span>
                    <span className="font-mono text-xs text-ink-500">
                      /100
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <h2 className="font-serif text-xl font-bold leading-snug text-ink-900 sm:text-2xl">
                  “42 repositories, 38 of them named final-v2, and not a single
                  README in sight.”
                </h2>
                <p className="text-sm leading-relaxed text-ink-700 sm:text-base">
                  Your GitHub looks like an archaeologist’s dream of abandoned
                  weekend momentum. Every three weeks you discover a brand-new
                  stack, initialize a repo with{" "}
                  <code className="rounded bg-cream-200 px-1.5 py-0.5 font-mono text-xs text-saffron-700">
                    initial commit
                  </code>
                  , push two frantic 2:00 AM fixes, and vanish before writing a
                  single line of documentation.
                </p>

                <div className="grid gap-3 pt-2 sm:grid-cols-3">
                  <div className="rounded-2xl border border-amber-200/70 bg-cream-50 p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-saffron-600">
                      Coding Habit
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                      Commits spike 400% at 1:47 AM with messages like
                      &ldquo;pls work&rdquo;.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                      Strength
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                      Fearless TypeScript &amp; Rust experimentation across side
                      quests.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-700">
                      Weakness
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                      12% README coverage — even you forgot what half these apps
                      do.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
