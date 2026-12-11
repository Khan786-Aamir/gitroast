import React from "react";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  accentColor?: "orange" | "cyan" | "violet" | "rose";
}

const ACCENT_MAP = {
  orange: {
    iconBg: "bg-cream-200 border-saffron-500/30 text-saffron-700",
    badge: "text-saffron-700 bg-cream-200 border-saffron-500/25",
  },
  cyan: {
    iconBg: "bg-amber-50 border-amber-200 text-amber-700",
    badge: "text-amber-700 bg-amber-50 border-amber-200",
  },
  violet: {
    iconBg: "bg-stone-100 border-stone-200 text-ink-700",
    badge: "text-ink-700 bg-stone-100 border-stone-200",
  },
  rose: {
    iconBg: "bg-rose-50 border-rose-200 text-rose-600",
    badge: "text-rose-700 bg-rose-50 border-rose-200",
  },
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  badge,
  accentColor = "orange",
}: FeatureCardProps) {
  const accent = ACCENT_MAP[accentColor];

  return (
    <div className="editorial-card editorial-card-hover flex flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.iconBg}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          {badge && (
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${accent.badge}`}
            >
              {badge}
            </span>
          )}
        </div>
        <h3 className="font-serif text-lg font-bold text-ink-900">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          {description}
        </p>
      </div>
    </div>
  );
}
