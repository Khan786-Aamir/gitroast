"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Flame, Menu, Sparkles, X } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-amber-200/70 bg-cream-100/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-ink-900 transition"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-saffron-500 shadow-sm shadow-saffron-500/25 transition-transform duration-200 group-hover:scale-105">
            <Flame className="h-5 w-5 text-white" />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-ink-900">
            Git<span className="text-saffron-600">Roast</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-700 md:flex">
          <Link href="/#features" className="transition hover:text-saffron-600">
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
            className="flex items-center gap-1.5 text-saffron-600 transition hover:text-saffron-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Demo Roast
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-3.5 py-2 text-xs font-medium text-ink-700 shadow-sm transition hover:border-saffron-400 hover:text-ink-900"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-ink-700" />
            Public Data Only
          </a>
          <Link
            href="/#roast-input"
            className="inline-flex items-center gap-1.5 rounded-xl bg-saffron-500 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-saffron-500/25 transition hover:bg-saffron-600"
          >
            <Flame className="h-3.5 w-3.5" />
            Roast Me
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-amber-200 bg-white p-2 text-ink-700 transition hover:text-ink-900 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-amber-200/70 bg-cream-50 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2 text-sm font-medium text-ink-700">
            <Link
              href="/#features"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 transition hover:bg-cream-200/60 hover:text-ink-900"
            >
              Features
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 transition hover:bg-cream-200/60 hover:text-ink-900"
            >
              How It Works
            </Link>
            <Link
              href="/u/torvalds"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-saffron-600 transition hover:bg-cream-200/60"
            >
              Demo Roast (@torvalds)
            </Link>
            <Link
              href="/#roast-input"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-saffron-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Flame className="h-4 w-4" />
              Roast a Profile
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
