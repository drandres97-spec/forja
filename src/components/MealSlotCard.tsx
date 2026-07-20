"use client";

import { useState } from "react";
import { MealSlot } from "@/lib/nutrition";

const SPEED_STYLE: Record<string, string> = {
  Rápida: "bg-lime/15 text-lime",
  Elaborada: "bg-gold/15 text-gold",
};

export default function MealSlotCard({ slot }: { slot: MealSlot }) {
  const [highlighted, setHighlighted] = useState<string | null>(null);

  function surprise() {
    const pick = slot.options[Math.floor(Math.random() * slot.options.length)];
    setHighlighted(pick.id);
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold">{slot.title}</h3>
          <p className="text-xs text-muted">~{slot.kcalTarget} kcal</p>
        </div>
        <button
          onClick={surprise}
          className="rounded-lg border border-lime/40 px-3 py-1.5 text-xs font-semibold text-lime active:bg-lime/10"
        >
          🎲 Sorpréndeme
        </button>
      </div>

      <div className="space-y-2">
        {slot.options.map((opt) => (
          <div
            key={opt.id}
            className={`rounded-xl border px-3.5 py-3 transition ${
              highlighted === opt.id ? "border-lime bg-lime/10" : "border-border bg-surface-2"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm font-medium">{opt.name}</span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${SPEED_STYLE[opt.speed]}`}>
                {opt.speed}
              </span>
            </div>
            <div className="mt-1 text-xs text-muted">
              {opt.kcal} kcal · {opt.protein}g proteína
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
