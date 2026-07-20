import { DAILY_TARGET, NUTRITION_PLAN, NUTRITION_RULES } from "@/lib/nutrition";
import MealSlotCard from "@/components/MealSlotCard";

export default function ComidaPage() {
  return (
    <div className="px-4 py-5">
      <h1 className="mb-1 text-2xl font-black">Comida</h1>
      <p className="mb-4 text-sm text-muted">
        Plan calculado para {DAILY_TARGET.baseWeightKg} kg · recomposición / volumen limpio.
      </p>

      <div className="mb-5 grid grid-cols-4 gap-2">
        <div className="rounded-xl border border-border bg-surface px-2 py-3 text-center">
          <div className="text-lg font-black text-lime">{DAILY_TARGET.kcal}</div>
          <div className="text-[10px] text-muted">kcal</div>
        </div>
        <div className="rounded-xl border border-border bg-surface px-2 py-3 text-center">
          <div className="text-lg font-black">{DAILY_TARGET.proteinG}g</div>
          <div className="text-[10px] text-muted">Proteína</div>
        </div>
        <div className="rounded-xl border border-border bg-surface px-2 py-3 text-center">
          <div className="text-lg font-black">{DAILY_TARGET.carbsG}g</div>
          <div className="text-[10px] text-muted">Carbos</div>
        </div>
        <div className="rounded-xl border border-border bg-surface px-2 py-3 text-center">
          <div className="text-lg font-black">{DAILY_TARGET.fatG}g</div>
          <div className="text-[10px] text-muted">Grasas</div>
        </div>
      </div>

      <ul className="mb-6 space-y-1 rounded-2xl border border-border bg-surface p-4 text-xs text-muted">
        {NUTRITION_RULES.map((rule) => (
          <li key={rule}>• {rule}</li>
        ))}
      </ul>

      <div className="space-y-4">
        {NUTRITION_PLAN.map((slot) => (
          <MealSlotCard key={slot.id} slot={slot} />
        ))}
      </div>
    </div>
  );
}
