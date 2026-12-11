import React from "react";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RoastResultView } from "@/components/RoastResultView";
import { normalizeGithubUsername } from "@/lib/github";
import { RoastMode } from "@/lib/types";

const VALID_MODES = new Set<RoastMode>([
  "friendly",
  "savage",
  "senior",
  "founder",
]);

function resolveMode(rawMode: string | string[] | undefined): RoastMode {
  const modeStr = Array.isArray(rawMode) ? rawMode[0] : rawMode;
  if (modeStr && VALID_MODES.has(modeStr as RoastMode)) {
    return modeStr as RoastMode;
  }
  return "savage";
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ mode?: string | string[] }>;
}): Promise<Metadata> {
  const { username: rawParam } = await params;
  const resolvedSearch = await searchParams;
  const username =
    normalizeGithubUsername(decodeURIComponent(rawParam)) || "developer";
  const mode = resolveMode(resolvedSearch.mode);

  const ogUrl = `/api/og?username=${encodeURIComponent(
    username
  )}&mode=${encodeURIComponent(
    mode
  )}&headline=${encodeURIComponent(
    `See what AI says about @${username}'s GitHub repos and commit habits.`
  )}`;

  const title = `@${username} GitHub Roast`;
  const description = `AI-powered GitHub profile roast, coding habits, and developer score for @${username}.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | GitRoast`,
      description,
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: `GitRoast card for @${username}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | GitRoast`,
      description,
      images: [ogUrl],
    },
  };
}

export default async function UserRoastPage({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ mode?: string | string[] }>;
}) {
  const { username: rawParam } = await params;
  const resolvedSearch = await searchParams;

  const decodedUsername = decodeURIComponent(rawParam);
  const initialMode = resolveMode(resolvedSearch.mode);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <RoastResultView
          username={decodedUsername}
          initialMode={initialMode}
        />
      </main>
      <Footer />
    </div>
  );
}
