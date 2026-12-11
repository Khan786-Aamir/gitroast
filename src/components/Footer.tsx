import React from "react";
import Link from "next/link";
import { Flame, ShieldCheck } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";

function XTwitterIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const CONTACT_LINKS = [
  {
    name: "Twitter / X",
    href: "https://x.com/AamirKhan453200",
    icon: XTwitterIcon,
  },
  {
    name: "GitHub",
    href: "https://github.com/Khan786-Aamir",
    icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/aamir-khan-278b71317",
    icon: LinkedInIcon,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-amber-200/70 bg-cream-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-ink-900"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-saffron-500 shadow-sm shadow-saffron-500/20">
                <Flame className="h-4 w-4 text-white" />
              </div>
              <span className="font-serif text-lg font-bold tracking-tight">
                Git<span className="text-saffron-600">Roast</span>
              </span>
            </Link>
            <p className="max-w-md text-xs leading-relaxed text-ink-500">
              AI-powered GitHub profile roasts built for developers who can take
              a joke about their 42 abandoned side-project repositories.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-ink-700">
              <Link
                href="/#features"
                className="transition hover:text-saffron-600"
              >
                Features
              </Link>
              <Link
                href="/#how-it-works"
                className="transition hover:text-saffron-600"
              >
                How It Works
              </Link>
              <Link
                href="/u/torvalds"
                className="transition hover:text-saffron-600"
              >
                Example Roast
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-ink-500">Contact:</span>
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-3 py-1.5 text-xs font-medium text-ink-700 shadow-sm transition hover:border-saffron-400 hover:bg-cream-200/60 hover:text-saffron-700"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-amber-200/70 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-1.5 text-ink-700">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              Zero permanent storage. Only public GitHub API data is analyzed
              and temporarily cached.
            </span>
          </div>
          <p>© {new Date().getFullYear()} GitRoast. Built by Aamir Khan.</p>
        </div>
      </div>
    </footer>
  );
}
