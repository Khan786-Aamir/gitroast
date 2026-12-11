import React from "react";
import {
  BrainCircuit,
  Cpu,
  Flame,
  FolderSearch,
  Share2,
  Sparkles,
} from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { Footer } from "@/components/Footer";
import { GitHubIcon } from "@/components/GitHubIcon";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: GitHubIcon,
    title: "Enter Your GitHub Username",
    description:
      "Paste any public GitHub handle or profile URL. Zero login, zero OAuth permissions, zero stored credentials.",
  },
  {
    step: "02",
    icon: Cpu,
    title: "Deep Public Repo & Habit Scan",
    description:
      "Octokit inspects your public repos, stars, forks, languages, README coverage, and recent commit patterns.",
  },
  {
    step: "03",
    icon: Sparkles,
    title: "Get Roasted & Share Your Card",
    description:
      "Groq AI crafts your developer roast across 4 modes and renders a screenshot-ready OG card for X & LinkedIn.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-saffron-600">
                Built For Developers
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                More Than Just A Burn —{" "}
                <span className="text-gradient-saffron">Real Dev Signals</span>
              </h2>
              <p className="mt-3 text-sm text-ink-500 sm:text-base">
                Every roast is grounded in your actual GitHub data, repository
                health, and coding rhythm.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <FeatureCard
                icon={Flame}
                title="AI Powered Roast"
                badge="4 Modes"
                accentColor="orange"
                description="Switch between Savage, Friendly, Senior Engineer, and Startup Founder roasts powered by ultra-fast Groq inference."
              />
              <FeatureCard
                icon={BrainCircuit}
                title="Developer Personality Analysis"
                badge="Archetype"
                accentColor="cyan"
                description="Uncover your true engineering archetype, late-night commit habits, strengths, and honest blind spots."
              />
              <FeatureCard
                icon={FolderSearch}
                title="Repository Insights"
                badge="Octokit"
                accentColor="violet"
                description="Automatic breakdown of star traction, fork ratios, language distribution, and README documentation coverage."
              />
              <FeatureCard
                icon={Share2}
                title="Shareable Roast Cards"
                badge="1200×630 OG"
                accentColor="rose"
                description="Generate crisp, social-ready PNG share cards and one-click X/Twitter posts built for developer timelines."
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="border-t border-amber-200/70 bg-cream-50/80 py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-saffron-600">
                How It Works
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                From Username to Ego Check in{" "}
                <span className="text-gradient-saffron">Seconds</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="editorial-card editorial-card-hover relative rounded-3xl p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-saffron-500/25 bg-cream-200 text-saffron-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-serif text-2xl font-bold text-amber-300">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-bold text-ink-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
