"use client";

import { useState } from "react";
import { apiPost } from "@/lib/api-client";
import { useUser } from "@/lib/user-context";

export default function Onboarding() {
  const { completeOnboarding } = useUser();
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [goalWeight, setGoalWeight] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const weightNum = Number(weight);
    if (!name.trim()) {
      setError("Ingresa tu nombre.");
      return;
    }
    if (!Number.isFinite(weightNum) || weightNum <= 0) {
      setError("Ingresa un peso válido.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          weight: weightNum,
          goalWeight: goalWeight ? Number(goalWeight) : undefined,
        }),
      });
      if (!res.ok) throw new Error("No se pudo crear el usuario");
      const data = await res.json();
      await completeOnboarding(data.id);
    } catch {
      setError("Algo salió mal. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="text-4xl font-black tracking-tight text-lime mb-1">FORJA</div>
          <p className="text-muted text-sm">Tu coach y seguimiento de gimnasio</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1.5">¿Cómo te llamas?</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full rounded-xl px-4 py-3 text-base outline-none focus:border-lime"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1.5">¿Cuál es tu peso actual? (kg)</label>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="69"
              className="w-full rounded-xl px-4 py-3 text-base outline-none focus:border-lime"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1.5">Meta de peso (kg) · opcional</label>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              value={goalWeight}
              onChange={(e) => setGoalWeight(e.target.value)}
              placeholder="Opcional"
              className="w-full rounded-xl px-4 py-3 text-base outline-none focus:border-lime"
            />
          </div>

          {error && <p className="text-danger text-sm">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-lime text-background font-bold py-3.5 text-base active:scale-[0.98] transition disabled:opacity-60"
          >
            {submitting ? "Creando…" : "Empezar"}
          </button>
        </form>

        <p className="text-muted text-xs text-center mt-6">
          Esto crea tu registro solo en este celular. La rutina es siempre la misma para todos.
        </p>
      </div>
    </div>
  );
}
