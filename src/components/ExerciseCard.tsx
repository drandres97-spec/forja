"use client";

import { RoutineExercise } from "@/lib/routine";
import { IconPlus, IconSwap } from "@/components/icons";

export interface SetRow {
  weight: string;
  reps: string;
  rpe: string;
}

export interface LastTimeData {
  date: string;
  sets: { weight: number; reps: number; rpe: number | null }[];
}

interface Props {
  exercise: RoutineExercise;
  selected: { id: string; name: string };
  sets: SetRow[];
  lastTime: LastTimeData | null | undefined;
  onSetChange: (index: number, field: keyof SetRow, value: string) => void;
  onAddSet: () => void;
  onRemoveSet: (index: number) => void;
  onOpenSwitch: () => void;
}

const TAG_STYLE: Record<string, string> = {
  "Parcial en estiramiento": "bg-platinum/15 text-platinum",
  "Mente-músculo": "bg-lime/15 text-lime",
  "Tempo control": "bg-silver/15 text-silver",
  Estética: "bg-gold/15 text-gold",
};

export default function ExerciseCard({
  exercise,
  selected,
  sets,
  lastTime,
  onSetChange,
  onAddSet,
  onRemoveSet,
  onOpenSwitch,
}: Props) {
  const isSwitched = selected.id !== exercise.id;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold leading-tight">{selected.name}</h3>
          {isSwitched && <p className="text-xs text-lime">sustituye a {exercise.name}</p>}
          <p className="text-xs text-muted">
            {exercise.sets} · {exercise.target}
          </p>
        </div>
        <button
          onClick={onOpenSwitch}
          className="flex shrink-0 items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted active:bg-surface-2"
        >
          <IconSwap className="h-3.5 w-3.5" />
          Cambiar
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {exercise.tags.map((tag) => (
          <span key={tag} className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${TAG_STYLE[tag]}`}>
            {tag}
          </span>
        ))}
      </div>

      <p className="mb-3 text-xs leading-relaxed text-muted">{exercise.tip}</p>

      {lastTime === undefined ? null : lastTime === null ? (
        <p className="mb-2 text-xs text-muted">Sin registros previos de este ejercicio.</p>
      ) : (
        <p className="mb-2 text-xs text-muted">
          Última vez: {lastTime.sets.map((s) => `${s.weight}kg×${s.reps}`).join(" · ")}
        </p>
      )}

      <div className="space-y-2">
        <div className="grid grid-cols-[1.2rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_1.2rem] items-center gap-1.5 px-1 text-[11px] text-muted">
          <span>#</span>
          <span>Peso (kg)</span>
          <span>Reps</span>
          <span>RPE</span>
          <span />
        </div>
        {sets.map((set, i) => (
          <div
            key={i}
            className="grid grid-cols-[1.2rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_1.2rem] items-center gap-1.5"
          >
            <span className="text-center text-xs text-muted">{i + 1}</span>
            <input
              type="number"
              inputMode="decimal"
              value={set.weight}
              onChange={(e) => onSetChange(i, "weight", e.target.value)}
              placeholder="0"
              className="w-full min-w-0 rounded-lg px-1.5 py-2 text-center text-sm"
            />
            <input
              type="number"
              inputMode="numeric"
              value={set.reps}
              onChange={(e) => onSetChange(i, "reps", e.target.value)}
              placeholder="0"
              className="w-full min-w-0 rounded-lg px-1.5 py-2 text-center text-sm"
            />
            <input
              type="number"
              inputMode="decimal"
              min={1}
              max={10}
              value={set.rpe}
              onChange={(e) => onSetChange(i, "rpe", e.target.value)}
              placeholder="-"
              className="w-full min-w-0 rounded-lg px-1.5 py-2 text-center text-sm"
            />
            <button
              onClick={() => onRemoveSet(i)}
              className="text-center text-lg leading-none text-muted active:text-danger"
              aria-label="Quitar serie"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={onAddSet}
        className="mt-3 flex items-center gap-1 text-xs font-medium text-lime active:opacity-70"
      >
        <IconPlus className="h-3.5 w-3.5" />
        Añadir serie
      </button>
    </div>
  );
}
