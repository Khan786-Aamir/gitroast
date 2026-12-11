import React from "react";
import Link from "next/link";
import { AlertOctagon, ArrowLeft, RefreshCw } from "lucide-react";
import { GithubInput } from "./GithubInput";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Couldn't Roast This Profile",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="mx-auto max-w-2xl py-10">
      <div className="editorial-card rounded-3xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-600">
          <AlertOctagon className="h-7 w-7" />
        </div>

        <h1 className="mt-5 font-serif text-2xl font-bold text-ink-900">
          {title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-700">{message}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-xl bg-saffron-500 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-saffron-500/20 transition hover:bg-saffron-600"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-5 py-2.5 text-xs font-semibold text-ink-700 transition hover:bg-cream-50 hover:text-ink-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </Link>
        </div>

        <div className="mt-8 border-t border-amber-100 pt-6">
          <p className="mb-3 text-xs text-ink-500">
            Or roast another GitHub username:
          </p>
          <GithubInput showModeSelector={false} compact />
        </div>
      </div>
    </div>
  );
}
