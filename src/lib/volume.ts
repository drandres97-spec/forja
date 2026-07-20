import { findMuscleGroup, MuscleGroup } from "@/lib/routine";

export interface VolumeSetInput {
  exerciseId: string;
  weight: number;
  reps: number;
  date: Date;
}

export interface DateRange {
  start: Date;
  end: Date;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function currentWeekRange(now: Date): DateRange {
  const day = (now.getDay() + 6) % 7; // Monday = 0
  const start = startOfDay(now);
  start.setDate(start.getDate() - day);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return { start, end };
}

export function previousWeekRange(now: Date): DateRange {
  const { start } = currentWeekRange(now);
  const prevStart = new Date(start);
  prevStart.setDate(prevStart.getDate() - 7);
  return { start: prevStart, end: start };
}

export function currentMonthRange(now: Date): DateRange {
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return { start, end };
}

export function previousMonthRange(now: Date): DateRange {
  const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const end = new Date(now.getFullYear(), now.getMonth(), 1);
  return { start, end };
}

export function aggregateVolumeByMuscle(
  sets: VolumeSetInput[],
  range: DateRange
): Partial<Record<MuscleGroup, number>> {
  const result: Partial<Record<MuscleGroup, number>> = {};
  for (const set of sets) {
    if (set.date < range.start || set.date >= range.end) continue;
    const muscle = findMuscleGroup(set.exerciseId);
    if (!muscle) continue;
    result[muscle] = (result[muscle] ?? 0) + set.weight * set.reps;
  }
  return result;
}

export const MUSCLE_LABELS: Record<MuscleGroup, string> = {
  pecho: "Pecho",
  espalda: "Espalda",
  hombro: "Hombro",
  biceps: "Bíceps",
  triceps: "Tríceps",
  cuadriceps: "Cuádriceps",
  femoral: "Femoral",
  gluteo: "Glúteo",
  gemelo: "Gemelo",
  abdomen: "Abdomen",
  antebrazo: "Antebrazo",
  trapecio: "Trapecio",
};
