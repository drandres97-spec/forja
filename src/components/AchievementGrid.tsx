"use client";

import { IconLock } from "@/components/icons";

export interface AchievementItem {
  id: string;
  name: string;
  description: string;
  tier: string;
  icon: string;
  unlocked: boolean;
  unlockedAt: string | null;
}

const TIER_COLOR: Record<string, string> = {
  Bronce: "border-bronze/40",
  Plata: "border-silver/40",
  Oro: "border-gold/40",
  Platino: "border-platinum/40",
};

export default function AchievementGrid({ achievements }: { achievements: AchievementItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {achievements.map((a) => (
        <div
          key={a.id}
          className={`rounded-2xl border bg-surface p-3.5 ${
            a.unlocked ? TIER_COLOR[a.tier] : "border-border opacity-50"
          }`}
        >
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-2xl">{a.unlocked ? a.icon : "🔒"}</span>
            {!a.unlocked && <IconLock className="h-3.5 w-3.5 text-muted" />}
          </div>
          <div className="text-sm font-bold leading-tight">{a.name}</div>
          <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">{a.tier}</div>
          <p className="mt-1 text-xs leading-snug text-muted">{a.description}</p>
        </div>
      ))}
    </div>
  );
}
