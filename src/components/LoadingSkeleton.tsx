import React from "react";
import { Flame } from "lucide-react";

export function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="editorial-card flex items-center gap-3 rounded-2xl px-5 py-3.5 text-sm text-ink-700">
        <div className="flex h-8 w-8 animate-pulse items-center justify-center rounded-xl bg-cream-200 text-saffron-600">
          <Flame className="h-4 w-4" />
        </div>
        <span>
          Inspecting public repos, READMEs, and commit habits with AI...
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Sidebar Skeleton */}
        <div className="space-y-6 lg:col-span-4">
          <div className="editorial-card animate-pulse rounded-3xl p-6">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-2xl bg-cream-200/70" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-36 rounded bg-cream-200/70" />
                <div className="h-4 w-24 rounded bg-cream-200/50" />
              </div>
            </div>
            <div className="mt-5 h-12 rounded-xl bg-cream-200/50" />
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="h-16 rounded-2xl bg-cream-200/50" />
              <div className="h-16 rounded-2xl bg-cream-200/50" />
              <div className="h-16 rounded-2xl bg-cream-200/50" />
              <div className="h-16 rounded-2xl bg-cream-200/50" />
            </div>
          </div>

          <div className="editorial-card animate-pulse rounded-3xl p-6">
            <div className="h-4 w-32 rounded bg-cream-200/70" />
            <div className="mt-5 h-24 rounded-2xl bg-cream-200/50" />
          </div>
        </div>

        {/* Right Roast Content Skeleton */}
        <div className="space-y-6 lg:col-span-8">
          <div className="editorial-card animate-pulse rounded-3xl p-8">
            <div className="h-6 w-32 rounded-full bg-cream-200/70" />
            <div className="mt-5 h-9 w-4/5 rounded bg-cream-200/70" />
            <div className="mt-5 h-16 rounded-2xl bg-cream-200/50" />
            <div className="mt-6 space-y-3">
              <div className="h-4 w-full rounded bg-cream-200/50" />
              <div className="h-4 w-11/12 rounded bg-cream-200/50" />
              <div className="h-4 w-4/5 rounded bg-cream-200/50" />
              <div className="h-4 w-10/12 rounded bg-cream-200/50" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="editorial-card h-44 animate-pulse rounded-2xl p-5"
              >
                <div className="h-4 w-28 rounded bg-cream-200/70" />
                <div className="mt-4 space-y-2.5">
                  <div className="h-3.5 w-full rounded bg-cream-200/50" />
                  <div className="h-3.5 w-5/6 rounded bg-cream-200/50" />
                  <div className="h-3.5 w-4/6 rounded bg-cream-200/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
