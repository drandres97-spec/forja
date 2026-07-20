import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";
import { classifyTier, STRENGTH_ANCHORS } from "@/lib/strength-ranks";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const latestWeight = await prisma.bodyWeightEntry.findFirst({
      where: { userId: user.id },
      orderBy: { date: "desc" },
    });
    const bodyWeight = latestWeight?.weight ?? null;

    const results = await Promise.all(
      STRENGTH_ANCHORS.map(async (anchor) => {
        const candidates = await Promise.all(
          anchor.exercises.map(async (exercise) => {
            const [record, sessionCount] = await Promise.all([
              prisma.personalRecord.findUnique({
                where: { userId_exerciseId: { userId: user.id, exerciseId: exercise.id } },
              }),
              prisma.sessionExercise.count({
                where: { exerciseId: exercise.id, session: { userId: user.id } },
              }),
            ]);
            return { exercise, record, sessionCount };
          })
        );

        const withData = candidates.filter((c) => c.record);
        if (withData.length === 0 || !bodyWeight) {
          return {
            category: anchor.category,
            title: anchor.title,
            hasData: false,
            exerciseLabel: null,
            ratio: null,
            tier: null,
          };
        }

        withData.sort((a, b) => {
          if (b.sessionCount !== a.sessionCount) return b.sessionCount - a.sessionCount;
          return (b.record!.date.getTime() ?? 0) - (a.record!.date.getTime() ?? 0);
        });
        const best = withData[0];
        const ratio = best.record!.weight / bodyWeight;
        const tier = classifyTier(ratio, best.exercise.thresholds);

        return {
          category: anchor.category,
          title: anchor.title,
          hasData: true,
          exerciseLabel: best.exercise.label,
          weight: best.record!.weight,
          bodyWeight,
          ratio,
          tier,
        };
      })
    );

    return NextResponse.json({ ranks: results });
  } catch (error) {
    return authErrorResponse(error);
  }
}
