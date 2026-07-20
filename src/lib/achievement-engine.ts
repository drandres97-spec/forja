import { prisma } from "@/lib/db";
import { evaluateAchievements, AchievementContext, SessionSummary } from "@/lib/achievements";
import { findMuscleGroup } from "@/lib/routine";

export async function updatePersonalRecords(
  userId: string,
  exercises: { exerciseId: string; sets: { weight: number; reps: number }[] }[],
  date: Date
): Promise<boolean> {
  let beatenExisting = false;
  for (const exercise of exercises) {
    if (exercise.sets.length === 0) continue;
    const best = exercise.sets.reduce((b, s) =>
      s.weight > b.weight || (s.weight === b.weight && s.reps > b.reps) ? s : b
    );
    const existing = await prisma.personalRecord.findUnique({
      where: { userId_exerciseId: { userId, exerciseId: exercise.exerciseId } },
    });
    const improves =
      !existing || best.weight > existing.weight || (best.weight === existing.weight && best.reps > existing.reps);
    if (improves) {
      await prisma.personalRecord.upsert({
        where: { userId_exerciseId: { userId, exerciseId: exercise.exerciseId } },
        create: { userId, exerciseId: exercise.exerciseId, weight: best.weight, reps: best.reps, date },
        update: { weight: best.weight, reps: best.reps, date },
      });
      if (existing) beatenExisting = true;
    }
  }
  return beatenExisting;
}

export async function runAchievementEngine(userId: string, prBeatenNow: boolean): Promise<string[]> {
  const [sessions, bodyWeights, alreadyUnlocked] = await Promise.all([
    prisma.workoutSession.findMany({
      where: { userId },
      include: { exercises: { include: { sets: true } } },
    }),
    prisma.bodyWeightEntry.findMany({ where: { userId }, select: { date: true } }),
    prisma.unlockedAchievement.findMany({ where: { userId }, select: { achievementId: true } }),
  ]);

  const sessionSummaries: SessionSummary[] = sessions.map((s) => ({
    id: s.id,
    day: s.day,
    date: s.date,
    totalVolume: s.totalVolume,
    exercises: s.exercises.map((e) => ({
      exerciseId: e.exerciseId,
      muscleGroup: findMuscleGroup(e.exerciseId),
      maxWeight: e.sets.reduce((max, set) => Math.max(max, set.weight), 0),
    })),
  }));

  const ctx: AchievementContext = {
    sessions: sessionSummaries,
    bodyWeightDates: bodyWeights.map((b) => b.date),
    prBeatenNow,
  };

  const satisfiedIds = evaluateAchievements(ctx);
  const alreadyIds = new Set(alreadyUnlocked.map((u) => u.achievementId));
  const newIds = satisfiedIds.filter((id) => !alreadyIds.has(id));

  if (newIds.length > 0) {
    await prisma.unlockedAchievement.createMany({
      data: newIds.map((achievementId) => ({ userId, achievementId })),
    });
  }

  return newIds;
}
