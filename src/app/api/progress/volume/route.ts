import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";
import {
  aggregateVolumeByMuscle,
  currentMonthRange,
  currentWeekRange,
  previousMonthRange,
  previousWeekRange,
  VolumeSetInput,
} from "@/lib/volume";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") === "month" ? "month" : "week";

    const now = new Date();
    const range = period === "month" ? currentMonthRange(now) : currentWeekRange(now);
    const prevRange = period === "month" ? previousMonthRange(now) : previousWeekRange(now);

    const sessions = await prisma.workoutSession.findMany({
      where: { userId: user.id, date: { gte: prevRange.start, lt: range.end } },
      include: { exercises: { include: { sets: true } } },
    });

    const sets: VolumeSetInput[] = sessions.flatMap((s) =>
      s.exercises.flatMap((e) =>
        e.sets.map((set) => ({ exerciseId: e.exerciseId, weight: set.weight, reps: set.reps, date: s.date }))
      )
    );

    const current = aggregateVolumeByMuscle(sets, range);
    const previous = aggregateVolumeByMuscle(sets, prevRange);

    return NextResponse.json({ period, current, previous });
  } catch (error) {
    return authErrorResponse(error);
  }
}
