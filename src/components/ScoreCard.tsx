import React from "react";
import { Award, Flame } from "lucide-react";
import { RoastScores } from "@/lib/types";

interface ScoreCardProps {
  scores: RoastScores;
}

function getScoreVerdict(score: number): {
  label: string;
  colorClass: string;
  barClass: string;
} {
  if (score >= 85) {
    return {
      label: "Certified 10x Legend",
      colorClass: "text-emerald-700",
      barClass: "from-emerald-500 to-teal-500",
    };
  }
  if (score >= 68) {
    return {
      label: "Solid Shipper",
      colorClass: "text-saffron-700",
      barClass: "from-saffron-400 to-saffron-600",
    };
  }
  if (score >= 48) {
    return {
      label: "Chaotic Side-Quester",
      colorClass: "text-amber-700",
      barClass: "from-amber-400 to-orange-500",
    };
  }
  return {
    label: "Needs Urgent PR Review",
    colorClass: "text-rose-700",
    barClass: "from-rose-500 to-orange-500",
  };
}

export function ScoreCard({ scores }: ScoreCardProps) {
  const verdict = getScoreVerdict(scores.overall);

  const metrics = [
    { label: "Code Signal", value: scores.codeQuality },
    { label: "Documentation", value: scores.documentation },
    { label: "Activity", value: scores.activity },
    { label: "Originality", value: scores.originality },
  ];

  return (
    <div className="editorial-card rounded-3xl p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-saffron-600" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-700">
            GitRoast Score
          </h2>
        </div>
        <span className={`font-mono text-xs font-semibold ${verdict.colorClass}`}>
          {verdict.label}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-saffron-500/30 bg-cream-200/80">
          <Flame className="mb-0.5 h-4 w-4 text-saffron-600" />
          <div className="flex items-baseline gap-0.5 font-mono">
            <span className="text-3xl font-black text-ink-900">
              {scores.overall}
            </span>
            <span className="text-xs text-ink-500">/100</span>
          </div>
        </div>

        <div className="flex-1 space-y-2.5">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="text-ink-500">{metric.label}</span>
                <span className="font-mono font-semibold text-ink-900">
                  {metric.value}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream-200">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${verdict.barClass} transition-all duration-700`}
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
