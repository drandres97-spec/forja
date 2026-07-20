"use client";

export interface RankResult {
  category: string;
  title: string;
  hasData: boolean;
  exerciseLabel: string | null;
  weight?: number;
  bodyWeight?: number;
  ratio: number | null;
  tier: string | null;
}

const TIER_COLOR: Record<string, string> = {
  Novato: "text-muted border-border",
  Intermedio: "text-silver border-silver/40",
  Avanzado: "text-gold border-gold/40",
  Élite: "text-lime border-lime/40",
};

const TIER_ORDER = ["Novato", "Intermedio", "Avanzado", "Élite"];

export default function RankCard({ rank }: { rank: RankResult }) {
  if (!rank.hasData || !rank.tier) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-4">
        <div className="text-sm font-bold">{rank.title}</div>
        <p className="mt-1 text-xs text-muted">Registra un peso corporal y una serie en este grupo para ver tu rango.</p>
      </div>
    );
  }

  const tierIndex = TIER_ORDER.indexOf(rank.tier);
  const pct = Math.min(100, ((tierIndex + 1) / TIER_ORDER.length) * 100);

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-bold">{rank.title}</div>
          <div className="text-xs text-muted">{rank.exerciseLabel}</div>
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${TIER_COLOR[rank.tier]}`}>
          {rank.tier}
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-lime" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 text-xs text-muted">
        {rank.weight}kg · {rank.ratio?.toFixed(2)}× tu peso corporal ({rank.bodyWeight}kg)
      </div>
    </div>
  );
}
