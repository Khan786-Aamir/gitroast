"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Share2,
  X,
} from "lucide-react";
import { GitHubAnalysis, RoastOutput } from "@/lib/types";
import { useToast } from "./ToastProvider";

interface ShareButtonProps {
  profile: GitHubAnalysis;
  roast: RoastOutput;
}

export function ShareButton({ profile, roast }: ShareButtonProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [cardLoaded, setCardLoaded] = useState(false);

  const ogCardUrl = useMemo(() => {
    const params = new URLSearchParams({
      username: profile.username,
      score: String(roast.scores.overall),
      headline: roast.headline,
      personality: roast.personality,
      mode: roast.mode,
      avatar: profile.avatarUrl,
    });
    return `/api/og?${params.toString()}`;
  }, [profile.username, profile.avatarUrl, roast]);

  const handleCopyRoast = async () => {
    const formattedText = [
      `🔥 GitRoast for @${profile.username} (${roast.scores.overall}/100)`,
      `Archetype: ${roast.personality}`,
      `"${roast.headline}"`,
      "",
      roast.roastText,
      "",
      `Get roasted: ${typeof window !== "undefined" ? window.location.href : ""}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      showToast("Roast copied to clipboard!", "success");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast("Unable to copy automatically. Try selecting the text.", "error");
    }
  };

  const handleShareOnX = () => {
    const pageUrl =
      typeof window !== "undefined"
        ? window.location.href
        : `https://gitroast.app/u/${profile.username}`;
    const tweetText = `GitRoast gave my GitHub (@${profile.username}) ${roast.scores.overall}/100 🔥\n\n"${roast.headline}"\n\nArchetype: ${roast.personality}\n\nRoast yours:`;
    const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      tweetText
    )}&url=${encodeURIComponent(pageUrl)}`;
    window.open(intentUrl, "_blank", "noopener,noreferrer");
  };

  const handleOpenShareCard = () => {
    setCardLoaded(false);
    setModalOpen(true);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopyRoast}
          className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-xs font-semibold text-ink-700 shadow-sm transition hover:border-saffron-400 hover:bg-cream-50 hover:text-ink-900"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-saffron-600" />
              Copy Roast
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShareOnX}
          className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-xs font-semibold text-ink-700 shadow-sm transition hover:border-saffron-400 hover:bg-cream-50 hover:text-ink-900"
        >
          <Share2 className="h-4 w-4 text-saffron-600" />
          Share on X
        </button>

        <button
          type="button"
          onClick={handleOpenShareCard}
          className="inline-flex items-center gap-2 rounded-xl bg-saffron-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-saffron-500/20 transition hover:bg-saffron-600"
        >
          <ImageIcon className="h-4 w-4" />
          Generate Share Card
        </button>
      </div>

      {/* Share Card Preview Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="GitRoast Share Card Preview"
        >
          <div className="editorial-card relative w-full max-w-3xl overflow-hidden rounded-3xl p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-ink-900">
                  Shareable Roast Card
                </h3>
                <p className="text-xs text-ink-500">
                  Optimized for X / Twitter, LinkedIn &amp; Discord (1200×630)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-amber-200 bg-cream-50 p-2 text-ink-500 transition hover:bg-cream-200 hover:text-ink-900"
                aria-label="Close share card modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-2xl border border-amber-200 bg-cream-50">
              {!cardLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-xs text-ink-500">
                  Rendering OG share card...
                </div>
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ogCardUrl}
                alt={`GitRoast share card for @${profile.username}`}
                onLoad={() => setCardLoaded(true)}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <a
                href={ogCardUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-xs font-semibold text-ink-700 transition hover:bg-cream-50 hover:text-ink-900"
              >
                <ExternalLink className="h-4 w-4" />
                Open Image
              </a>
              <a
                href={ogCardUrl}
                download={`gitroast-${profile.username}.png`}
                className="inline-flex items-center gap-2 rounded-xl bg-saffron-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-saffron-500/20 transition hover:bg-saffron-600"
              >
                <Download className="h-4 w-4" />
                Download PNG
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
