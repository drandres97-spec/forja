"use client";

import { AltExercise, RoutineExercise } from "@/lib/routine";
import { IconCheck, IconX } from "@/components/icons";

interface Props {
  exercise: RoutineExercise;
  currentId: string;
  onSelect: (choice: { id: string; name: string }) => void;
  onClose: () => void;
}

export default function ExerciseSwitchModal({ exercise, currentId, onSelect, onClose }: Props) {
  const options: { id: string; name: string }[] = [
    { id: exercise.id, name: exercise.name },
    ...exercise.alternatives.map((a: AltExercise) => ({ id: a.id, name: a.name })),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 max-h-[80vh] w-full overflow-y-auto rounded-t-2xl border-t border-border bg-surface p-5 sm:max-w-sm sm:rounded-2xl sm:border">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">Cambiar ejercicio</h3>
          <button onClick={onClose} className="p-1 text-muted" aria-label="Cerrar">
            <IconX className="h-5 w-5" />
          </button>
        </div>
        <p className="mb-3 text-sm text-muted">
          Solo afecta la sesión de hoy. La próxima vez volverá a mostrarse el ejercicio original.
        </p>
        <div className="space-y-2">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onSelect(opt)}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm ${
                opt.id === currentId ? "border-lime bg-lime/10 text-lime" : "border-border bg-surface-2"
              }`}
            >
              <span>{opt.name}</span>
              {opt.id === currentId && <IconCheck className="h-4 w-4 shrink-0" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
