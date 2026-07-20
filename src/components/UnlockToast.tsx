"use client";

import { ACHIEVEMENTS } from "@/lib/achievements";

const TIER_COLOR: Record<string, string> = {
  Bronce: "text-bronze",
  Plata: "text-silver",
  Oro: "text-gold",
  Platino: "text-platinum",
};

export default function UnlockToast({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const unlocked = ACHIEVEMENTS.filter((a) => ids.includes(a.id));
  if (unlocked.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative z-10 w-full max-w-sm rounded-2xl border border-lime/40 bg-surface p-6 text-center">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-lime">
          ¡Logro{unlocked.length > 1 ? "s" : ""} desbloqueado{unlocked.length > 1 ? "s" : ""}!
        </p>
        <div className="my-4 space-y-4">
          {unlocked.map((a) => (
            <div key={a.id}>
              <div className="text-5xl">{a.icon}</div>
              <div className="mt-2 text-lg font-bold">{a.name}</div>
              <div className={`text-xs font-semibold ${TIER_COLOR[a.tier]}`}>{a.tier}</div>
              <p className="mt-1 text-sm text-muted">{a.description}</p>
            </div>
          ))}
        </div>
        <button
          onClick={onClose}
          className="w-full rounded-xl bg-lime py-3 text-base font-bold text-background active:scale-[0.98]"
        >
          Genial
        </button>
      </div>
    </div>
  );
}
