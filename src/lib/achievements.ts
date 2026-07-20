import { DayId, MuscleGroup } from "@/lib/routine";

export type AchievementTier = "Bronce" | "Plata" | "Oro" | "Platino";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  tier: AchievementTier;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "primer_fierro", name: "Primer Fierro", description: "Completa tu primera sesión de entreno.", tier: "Bronce", icon: "💪" },
  { id: "semana_full", name: "Semana Full", description: "Entrena 4 días dentro de una misma ventana de 7 días.", tier: "Plata", icon: "🔥" },
  { id: "en_racha", name: "En Racha", description: "4 semanas seguidas con 4 o más días de entreno.", tier: "Oro", icon: "⚡" },
  { id: "mes_acero", name: "Mes de Acero", description: "16 sesiones dentro de un mismo mes calendario.", tier: "Oro", icon: "🛡️" },
  { id: "record_personal", name: "Récord Personal", description: "Supera una carga anterior en cualquier ejercicio.", tier: "Plata", icon: "🏆" },
  { id: "bestia_volumen", name: "Bestia de Volumen", description: "Más de 8.000 kg de volumen total en una sola sesión.", tier: "Oro", icon: "🐘" },
  { id: "autoconsciente", name: "Autoconsciente", description: "Registra tu peso corporal en 4 semanas distintas.", tier: "Bronce", icon: "⚖️" },
  { id: "milla_extra", name: "Milla Extra", description: "Completa el día Extra 4 veces.", tier: "Oro", icon: "🎯" },
  { id: "core_hierro", name: "Core de Hierro", description: "Registra ejercicios de abdomen 10 veces.", tier: "Plata", icon: "🧱" },
  { id: "antebrazos_acero", name: "Antebrazos de Acero", description: "Registra ejercicios de antebrazo 10 veces.", tier: "Plata", icon: "🦾" },
  { id: "club_20", name: "Club de los 20", description: "Acumula 20 sesiones totales.", tier: "Oro", icon: "🔢" },
  { id: "medio_centenar", name: "Medio Centenar", description: "Acumula 50 sesiones totales.", tier: "Platino", icon: "💎" },
  { id: "vuelta_triunfal", name: "Vuelta Triunfal", description: "Vuelve a entrenar tras 10 o más días sin registrar nada.", tier: "Bronce", icon: "🔄" },
  { id: "racha_8_semanas", name: "Racha de 8 Semanas", description: "8 semanas seguidas con 4 o más sesiones cada una.", tier: "Platino", icon: "👑" },
  { id: "progreso_constante", name: "Progreso Constante", description: "Sube la carga en el mismo ejercicio 3 veces distintas en un mes.", tier: "Bronce", icon: "📈" },
  { id: "doble_bestia", name: "Doble Bestia", description: "Más de 12.000 kg de volumen en una sola sesión.", tier: "Platino", icon: "🐋" },
  { id: "semana_perfecta", name: "Semana Perfecta", description: "Completa los 4 días obligatorios más el Extra en la misma semana.", tier: "Plata", icon: "✅" },
  { id: "ambas_piernas", name: "Ambas Piernas", description: "Entrena Pierna A y Pierna B en la misma semana, en 6 semanas distintas.", tier: "Plata", icon: "🦵" },
];

export interface SessionExerciseSummary {
  exerciseId: string;
  muscleGroup?: MuscleGroup;
  maxWeight: number;
}

export interface SessionSummary {
  id: string;
  day: DayId | string;
  date: Date;
  totalVolume: number;
  exercises: SessionExerciseSummary[];
}

export interface AchievementContext {
  sessions: SessionSummary[];
  bodyWeightDates: Date[];
  prBeatenNow: boolean;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const EPOCH_MONDAY = Date.UTC(1970, 0, 5);

function weekIndex(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayOfWeek = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - dayOfWeek);
  return Math.floor((date.getTime() - EPOCH_MONDAY) / (7 * DAY_MS));
}

function monthKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function dateKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function consecutiveWeeksWithMinSessions(
  sessions: SessionSummary[],
  minPerWeek: number,
  streakLength: number
): boolean {
  const counts = new Map<number, number>();
  for (const s of sessions) {
    const w = weekIndex(s.date);
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const weeks = [...counts.keys()].sort((a, b) => a - b);
  let streak = 0;
  let prevWeek: number | null = null;
  for (const w of weeks) {
    const qualifies = (counts.get(w) ?? 0) >= minPerWeek;
    if (!qualifies) {
      streak = 0;
      prevWeek = null;
      continue;
    }
    streak = prevWeek !== null && w === prevWeek + 1 ? streak + 1 : 1;
    prevWeek = w;
    if (streak >= streakLength) return true;
  }
  return false;
}

const RULES: Record<string, (ctx: AchievementContext) => boolean> = {
  primer_fierro: (ctx) => ctx.sessions.length >= 1,

  semana_full: (ctx) => {
    const uniqueDates = [...new Set(ctx.sessions.map((s) => dateKey(s.date)))]
      .map((k) => new Date(k))
      .sort((a, b) => a.getTime() - b.getTime());
    for (let i = 0; i < uniqueDates.length; i++) {
      const windowEnd = uniqueDates[i].getTime() + 6 * DAY_MS;
      const count = uniqueDates.filter(
        (d) => d.getTime() >= uniqueDates[i].getTime() && d.getTime() <= windowEnd
      ).length;
      if (count >= 4) return true;
    }
    return false;
  },

  en_racha: (ctx) => consecutiveWeeksWithMinSessions(ctx.sessions, 4, 4),
  racha_8_semanas: (ctx) => consecutiveWeeksWithMinSessions(ctx.sessions, 4, 8),

  mes_acero: (ctx) => {
    const counts = new Map<string, number>();
    for (const s of ctx.sessions) {
      const k = monthKey(s.date);
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
    return [...counts.values()].some((c) => c >= 16);
  },

  record_personal: (ctx) => ctx.prBeatenNow,

  bestia_volumen: (ctx) => ctx.sessions.some((s) => s.totalVolume >= 8000),
  doble_bestia: (ctx) => ctx.sessions.some((s) => s.totalVolume >= 12000),

  autoconsciente: (ctx) => {
    const weeks = new Set(ctx.bodyWeightDates.map((d) => weekIndex(d)));
    return weeks.size >= 4;
  },

  milla_extra: (ctx) => ctx.sessions.filter((s) => s.day === "extra").length >= 4,

  core_hierro: (ctx) =>
    ctx.sessions.flatMap((s) => s.exercises).filter((e) => e.muscleGroup === "abdomen").length >= 10,

  antebrazos_acero: (ctx) =>
    ctx.sessions.flatMap((s) => s.exercises).filter((e) => e.muscleGroup === "antebrazo").length >= 10,

  club_20: (ctx) => ctx.sessions.length >= 20,
  medio_centenar: (ctx) => ctx.sessions.length >= 50,

  vuelta_triunfal: (ctx) => {
    const sorted = [...ctx.sessions].sort((a, b) => a.date.getTime() - b.date.getTime());
    for (let i = 1; i < sorted.length; i++) {
      const gapDays = (sorted[i].date.getTime() - sorted[i - 1].date.getTime()) / DAY_MS;
      if (gapDays >= 10) return true;
    }
    return false;
  },

  progreso_constante: (ctx) => {
    const byExerciseMonth = new Map<string, { date: Date; weight: number }[]>();
    for (const s of ctx.sessions) {
      const mKey = monthKey(s.date);
      for (const e of s.exercises) {
        const key = `${e.exerciseId}__${mKey}`;
        const arr = byExerciseMonth.get(key) ?? [];
        arr.push({ date: s.date, weight: e.maxWeight });
        byExerciseMonth.set(key, arr);
      }
    }
    for (const entries of byExerciseMonth.values()) {
      entries.sort((a, b) => a.date.getTime() - b.date.getTime());
      let increases = 0;
      for (let i = 1; i < entries.length; i++) {
        if (entries[i].weight > entries[i - 1].weight) increases++;
      }
      if (increases >= 3) return true;
    }
    return false;
  },

  semana_perfecta: (ctx) => {
    const byWeek = new Map<number, Set<string>>();
    for (const s of ctx.sessions) {
      const w = weekIndex(s.date);
      const set = byWeek.get(w) ?? new Set<string>();
      set.add(String(s.day));
      byWeek.set(w, set);
    }
    const required = ["empuje", "pierna_a", "tiron", "pierna_b", "extra"];
    return [...byWeek.values()].some((set) => required.every((d) => set.has(d)));
  },

  ambas_piernas: (ctx) => {
    const byWeek = new Map<number, Set<string>>();
    for (const s of ctx.sessions) {
      const w = weekIndex(s.date);
      const set = byWeek.get(w) ?? new Set<string>();
      set.add(String(s.day));
      byWeek.set(w, set);
    }
    let weeksWithBoth = 0;
    for (const set of byWeek.values()) {
      if (set.has("pierna_a") && set.has("pierna_b")) weeksWithBoth++;
    }
    return weeksWithBoth >= 6;
  },
};

export function evaluateAchievements(ctx: AchievementContext): string[] {
  return ACHIEVEMENTS.filter((a) => RULES[a.id]?.(ctx)).map((a) => a.id);
}

export function currentMonthChallengeProgress(sessions: SessionSummary[], now: Date) {
  const key = monthKey(now);
  const count = sessions.filter((s) => monthKey(s.date) === key).length;
  return { count, target: 18 };
}
