import Link from "next/link";
import { ROUTINE } from "@/lib/routine";

export default function EntrenoPage() {
  return (
    <div className="px-4 py-5">
      <h1 className="mb-1 text-2xl font-black">Entreno</h1>
      <p className="mb-5 text-sm text-muted">Elige el día que vas a entrenar hoy.</p>

      <div className="space-y-3">
        {ROUTINE.map((day) => (
          <Link
            key={day.id}
            href={`/entreno/${day.id}`}
            className="flex items-center justify-between rounded-2xl border border-border bg-surface px-4 py-4 active:bg-surface-2"
          >
            <div>
              <div className="font-bold">{day.title}</div>
              <div className="text-sm text-muted">{day.subtitle}</div>
              <div className="mt-1 text-xs text-muted">{day.exercises.length} ejercicios</div>
            </div>
            <div className="text-lime">→</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
