"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getDay } from "@/lib/routine";
import { apiGet, apiPost } from "@/lib/api-client";
import ExerciseCard, { SetRow, LastTimeData } from "@/components/ExerciseCard";
import ExerciseSwitchModal from "@/components/ExerciseSwitchModal";
import UnlockToast from "@/components/UnlockToast";

function parseSetCount(setsStr: string): number {
  const m = setsStr.match(/^(\d+)/);
  return m ? Math.min(Number(m[1]), 6) : 3;
}

function emptySet(): SetRow {
  return { weight: "", reps: "", rpe: "" };
}

interface SlotState {
  selected: { id: string; name: string };
  sets: SetRow[];
}

export default function DaySessionPage({ params }: { params: Promise<{ day: string }> }) {
  const { day: dayId } = use(params);
  const router = useRouter();
  const day = getDay(dayId);

  const [slots, setSlots] = useState<Record<string, SlotState>>({});
  const [lastTimeCache, setLastTimeCache] = useState<Record<string, LastTimeData | null>>({});
  const [switchingExerciseId, setSwitchingExerciseId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [unlocked, setUnlocked] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!day) return;
    const initial: Record<string, SlotState> = {};
    for (const ex of day.exercises) {
      initial[ex.id] = {
        selected: { id: ex.id, name: ex.name },
        sets: Array.from({ length: parseSetCount(ex.sets) }, emptySet),
      };
    }
    setSlots(initial);
    setLastTimeCache({});
    setNote("");
    setUnlocked(null);
    setError(null);

    const ids = day.exercises.map((e) => e.id);
    const qs = ids.map((id) => `exerciseId=${encodeURIComponent(id)}`).join("&");
    apiGet<{ results: Record<string, LastTimeData | null> }>(`/api/sessions/last?${qs}`)
      .then((res) => setLastTimeCache((prev) => ({ ...prev, ...res.results })))
      .catch(() => {});
  }, [dayId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!day) {
    return <div className="px-4 py-6">Día no encontrado.</div>;
  }

  function ensureLastTime(exerciseId: string) {
    setLastTimeCache((prev) => {
      if (exerciseId in prev) return prev;
      apiGet<{ results: Record<string, LastTimeData | null> }>(
        `/api/sessions/last?exerciseId=${encodeURIComponent(exerciseId)}`
      )
        .then((res) => setLastTimeCache((p) => ({ ...p, ...res.results })))
        .catch(() => {});
      return prev;
    });
  }

  function updateSlot(dayExerciseId: string, updater: (s: SlotState) => SlotState) {
    setSlots((prev) => ({ ...prev, [dayExerciseId]: updater(prev[dayExerciseId]) }));
  }

  function handleSetChange(dayExerciseId: string, index: number, field: keyof SetRow, value: string) {
    updateSlot(dayExerciseId, (s) => ({
      ...s,
      sets: s.sets.map((row, i) => (i === index ? { ...row, [field]: value } : row)),
    }));
  }

  function handleAddSet(dayExerciseId: string) {
    updateSlot(dayExerciseId, (s) => ({ ...s, sets: [...s.sets, emptySet()] }));
  }

  function handleRemoveSet(dayExerciseId: string, index: number) {
    updateSlot(dayExerciseId, (s) => ({ ...s, sets: s.sets.filter((_, i) => i !== index) }));
  }

  function handleSelectAlternative(dayExerciseId: string, choice: { id: string; name: string }) {
    updateSlot(dayExerciseId, (s) => ({ ...s, selected: choice }));
    ensureLastTime(choice.id);
    setSwitchingExerciseId(null);
  }

  async function handleFinish() {
    setError(null);
    const exercises = day!.exercises
      .map((ex, order) => {
        const slot = slots[ex.id];
        const sets = slot.sets
          .filter((r) => r.weight !== "" && r.reps !== "")
          .map((r, i) => ({
            setNumber: i + 1,
            weight: Number(r.weight),
            reps: Number(r.reps),
            rpe: r.rpe !== "" ? Number(r.rpe) : null,
          }));
        return { exerciseId: slot.selected.id, exerciseName: slot.selected.name, order, sets };
      })
      .filter((e) => e.sets.length > 0);

    if (exercises.length === 0) {
      setError("Registra al menos una serie para guardar la sesión.");
      return;
    }

    setSaving(true);
    try {
      const res = await apiPost<{ newlyUnlocked: string[] }>("/api/sessions", {
        day: day!.id,
        note: note.trim() || undefined,
        exercises,
      });
      if (res.newlyUnlocked?.length) {
        setUnlocked(res.newlyUnlocked);
      } else {
        router.push("/entreno");
      }
    } catch {
      setError("No se pudo guardar la sesión. Intenta de nuevo.");
    } finally {
      setSaving(false);
    }
  }

  const switchingExercise = day.exercises.find((e) => e.id === switchingExerciseId);

  return (
    <div className="px-4 py-5">
      <h1 className="mb-1 text-2xl font-black">{day.title}</h1>
      <p className="mb-5 text-sm text-muted">{day.subtitle}</p>

      <div className="space-y-4">
        {day.exercises.map((ex) => {
          const slot = slots[ex.id];
          if (!slot) return null;
          return (
            <ExerciseCard
              key={ex.id}
              exercise={ex}
              selected={slot.selected}
              sets={slot.sets}
              lastTime={lastTimeCache[slot.selected.id]}
              onSetChange={(i, field, value) => handleSetChange(ex.id, i, field, value)}
              onAddSet={() => handleAddSet(ex.id)}
              onRemoveSet={(i) => handleRemoveSet(ex.id, i)}
              onOpenSwitch={() => setSwitchingExerciseId(ex.id)}
            />
          );
        })}
      </div>

      <div className="mt-5 px-0.5">
        <label className="mb-1.5 block text-sm text-muted">Nota de la sesión (opcional)</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ej: dormí mal, molestia en el hombro…"
          rows={3}
          className="w-full rounded-xl px-4 py-3 text-sm"
        />
      </div>

      {error && <p className="mt-3 px-0.5 text-sm text-danger">{error}</p>}

      <div className="mt-5 px-0.5">
        <button
          onClick={handleFinish}
          disabled={saving}
          className="w-full rounded-xl bg-lime py-3.5 text-base font-bold text-background active:scale-[0.98] disabled:opacity-60"
        >
          {saving ? "Guardando…" : "Finalizar sesión"}
        </button>
      </div>

      {switchingExercise && (
        <ExerciseSwitchModal
          exercise={switchingExercise}
          currentId={slots[switchingExercise.id]?.selected.id ?? switchingExercise.id}
          onSelect={(choice) => handleSelectAlternative(switchingExercise.id, choice)}
          onClose={() => setSwitchingExerciseId(null)}
        />
      )}

      {unlocked && (
        <UnlockToast
          ids={unlocked}
          onClose={() => {
            setUnlocked(null);
            router.push("/entreno");
          }}
        />
      )}
    </div>
  );
}
