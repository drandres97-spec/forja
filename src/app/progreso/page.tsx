"use client";

import { useEffect, useState } from "react";
import { apiGet, apiPost } from "@/lib/api-client";
import WeightChart, { WeightPoint } from "@/components/WeightChart";
import RankCard, { RankResult } from "@/components/RankCard";
import { MUSCLE_LABELS } from "@/lib/volume";
import { MuscleGroup } from "@/lib/routine";
import { IconPlus } from "@/components/icons";

interface BodyWeightEntry {
  id: string;
  weight: number;
  date: string;
}

interface RecordItem {
  exerciseId: string;
  exerciseName: string;
  weight: number;
  reps: number;
  date: string;
}

interface VolumeResponse {
  period: "week" | "month";
  current: Partial<Record<MuscleGroup, number>>;
  previous: Partial<Record<MuscleGroup, number>>;
}

export default function ProgresoPage() {
  const [entries, setEntries] = useState<BodyWeightEntry[]>([]);
  const [goalWeight, setGoalWeight] = useState<number | null>(null);
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [ranks, setRanks] = useState<RankResult[]>([]);
  const [volumePeriod, setVolumePeriod] = useState<"week" | "month">("week");
  const [volume, setVolume] = useState<VolumeResponse | null>(null);
  const [showAllWeights, setShowAllWeights] = useState(false);
  const [newWeight, setNewWeight] = useState("");
  const [addingWeight, setAddingWeight] = useState(false);

  function loadAll() {
    apiGet<{ entries: BodyWeightEntry[]; goalWeight: number | null }>("/api/bodyweight").then((res) => {
      setEntries(res.entries);
      setGoalWeight(res.goalWeight);
    });
    apiGet<{ records: RecordItem[] }>("/api/records").then((res) => setRecords(res.records));
    apiGet<{ ranks: RankResult[] }>("/api/progress/strength").then((res) => setRanks(res.ranks));
  }

  useEffect(() => {
    loadAll();
  }, []);

  useEffect(() => {
    apiGet<VolumeResponse>(`/api/progress/volume?period=${volumePeriod}`).then(setVolume);
  }, [volumePeriod]);

  async function handleAddWeight(e: React.FormEvent) {
    e.preventDefault();
    const w = Number(newWeight);
    if (!Number.isFinite(w) || w <= 0) return;
    setAddingWeight(true);
    try {
      await apiPost("/api/bodyweight", { weight: w });
      setNewWeight("");
      loadAll();
    } finally {
      setAddingWeight(false);
    }
  }

  const chartData: WeightPoint[] = entries.map((e) => ({ date: e.date, weight: e.weight }));
  const current = entries[entries.length - 1];
  const previous = entries[entries.length - 2];
  const trend = current && previous ? current.weight - previous.weight : null;

  const sortedHistory = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const visibleHistory = showAllWeights ? sortedHistory : sortedHistory.slice(0, 5);

  const muscles = Array.from(
    new Set([...Object.keys(volume?.current ?? {}), ...Object.keys(volume?.previous ?? {})])
  ) as MuscleGroup[];
  const maxVolume = Math.max(
    1,
    ...muscles.map((m) => Math.max(volume?.current?.[m] ?? 0, volume?.previous?.[m] ?? 0))
  );

  return (
    <div className="space-y-6 px-4 py-5">
      <div>
        <h1 className="mb-4 text-2xl font-black">Progreso</h1>

        <div className="rounded-2xl border border-border bg-surface p-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs text-muted">Peso actual</div>
              <div className="text-3xl font-black">{current ? `${current.weight} kg` : "—"}</div>
              {trend !== null && (
                <div className={`text-xs font-medium ${trend <= 0 ? "text-lime" : "text-danger"}`}>
                  {trend > 0 ? "+" : ""}
                  {trend.toFixed(1)} kg vs. pesaje anterior
                </div>
              )}
            </div>
            {goalWeight && (
              <div className="text-right">
                <div className="text-xs text-muted">Meta</div>
                <div className="text-lg font-bold text-lime">{goalWeight} kg</div>
              </div>
            )}
          </div>

          <div className="mt-4">
            <WeightChart data={chartData} goalWeight={goalWeight} />
          </div>

          <form onSubmit={handleAddWeight} className="mt-3 flex gap-2">
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
              placeholder="Nuevo peso (kg)"
              className="flex-1 rounded-xl px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={addingWeight}
              className="flex items-center gap-1 rounded-xl bg-lime px-4 py-2.5 text-sm font-bold text-background disabled:opacity-60"
            >
              <IconPlus className="h-4 w-4" />
              Registrar
            </button>
          </form>

          {sortedHistory.length > 0 && (
            <div className="mt-4 border-t border-border pt-3">
              <div className="mb-1 text-xs text-muted">Historial</div>
              <div className="space-y-1">
                {visibleHistory.map((e) => (
                  <div key={e.id} className="flex justify-between text-sm">
                    <span className="text-muted">
                      {new Date(e.date).toLocaleDateString("es", { day: "2-digit", month: "short", year: "numeric" })}
                    </span>
                    <span className="font-medium">{e.weight} kg</span>
                  </div>
                ))}
              </div>
              {sortedHistory.length > 5 && (
                <button
                  onClick={() => setShowAllWeights((v) => !v)}
                  className="mt-2 text-xs font-medium text-lime"
                >
                  {showAllWeights ? "Ver menos" : `Ver los ${sortedHistory.length} pesajes`}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-bold">Rangos de fuerza</h2>
        <div className="space-y-3">
          {ranks.map((r) => (
            <RankCard key={r.category} rank={r} />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">Volumen por músculo</h2>
          <div className="flex rounded-lg border border-border p-0.5 text-xs">
            <button
              onClick={() => setVolumePeriod("week")}
              className={`rounded-md px-2.5 py-1 ${volumePeriod === "week" ? "bg-lime text-background font-bold" : "text-muted"}`}
            >
              Semana
            </button>
            <button
              onClick={() => setVolumePeriod("month")}
              className={`rounded-md px-2.5 py-1 ${volumePeriod === "month" ? "bg-lime text-background font-bold" : "text-muted"}`}
            >
              Mes
            </button>
          </div>
        </div>

        {muscles.length === 0 ? (
          <p className="text-sm text-muted">Sin datos de volumen todavía.</p>
        ) : (
          <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
            {muscles
              .sort((a, b) => (volume?.current?.[b] ?? 0) - (volume?.current?.[a] ?? 0))
              .map((m) => {
                const cur = volume?.current?.[m] ?? 0;
                const prev = volume?.previous?.[m] ?? 0;
                return (
                  <div key={m}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium">{MUSCLE_LABELS[m]}</span>
                      <span className="text-muted">
                        {Math.round(cur).toLocaleString()} kg{" "}
                        <span className="text-muted/70">(antes {Math.round(prev).toLocaleString()} kg)</span>
                      </span>
                    </div>
                    <div className="relative h-2 w-full overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-border"
                        style={{ width: `${(prev / maxVolume) * 100}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-lime"
                        style={{ width: `${(cur / maxVolume) * 100}%`, opacity: 0.85 }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-bold">Récords personales</h2>
        {records.length === 0 ? (
          <p className="text-sm text-muted">Aún no tienes récords registrados.</p>
        ) : (
          <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
            {records.map((r) => (
              <div key={r.exerciseId} className="flex items-center justify-between px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{r.exerciseName}</div>
                  <div className="text-xs text-muted">
                    {new Date(r.date).toLocaleDateString("es", { day: "2-digit", month: "short", year: "numeric" })}
                  </div>
                </div>
                <div className="shrink-0 font-bold text-lime">
                  {r.weight}kg × {r.reps}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
