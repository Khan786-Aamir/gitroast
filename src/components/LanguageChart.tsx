import React from "react";
import { Code2 } from "lucide-react";
import { LanguageStat } from "@/lib/types";

interface LanguageChartProps {
  languages: LanguageStat[];
}

export function LanguageChart({ languages }: LanguageChartProps) {
  return (
    <div className="editorial-card rounded-3xl p-6">
      <div className="flex items-center gap-2">
        <Code2 className="h-4 w-4 text-saffron-600" />
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-700">
          Language Stack
        </h2>
      </div>

      {languages.length === 0 ? (
        <p className="mt-4 font-mono text-xs text-ink-500">
          No primary programming languages detected across public repos.
        </p>
      ) : (
        <>
          {/* Stacked Multi-Color Bar */}
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-cream-200">
            {languages.map((lang) => (
              <div
                key={lang.name}
                title={`${lang.name}: ${lang.percentage}%`}
                style={{
                  width: `${Math.max(4, lang.percentage)}%`,
                  backgroundColor: lang.color,
                }}
                className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>

          <div className="mt-4 space-y-2.5">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span className="font-medium text-ink-900">{lang.name}</span>
                  <span className="font-mono text-[11px] text-ink-500">
                    ({lang.count} {lang.count === 1 ? "repo" : "repos"})
                  </span>
                </div>
                <span className="font-mono font-semibold text-ink-700">
                  {lang.percentage}%
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
