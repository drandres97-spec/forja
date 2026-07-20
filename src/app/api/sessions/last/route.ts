import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const { searchParams } = new URL(request.url);
    const exerciseIds = searchParams.getAll("exerciseId");
    if (exerciseIds.length === 0) {
      return NextResponse.json({ error: "exerciseId es requerido" }, { status: 400 });
    }

    const results: Record<string, { date: string; sets: { weight: number; reps: number; rpe: number | null }[] } | null> = {};

    await Promise.all(
      exerciseIds.map(async (exerciseId) => {
        const last = await prisma.sessionExercise.findFirst({
          where: { exerciseId, session: { userId: user.id } },
          orderBy: { session: { date: "desc" } },
          include: { sets: { orderBy: { setNumber: "asc" } }, session: true },
        });
        results[exerciseId] = last
          ? {
              date: last.session.date.toISOString(),
              sets: last.sets.map((s) => ({ weight: s.weight, reps: s.reps, rpe: s.rpe })),
            }
          : null;
      })
    );

    return NextResponse.json({ results });
  } catch (error) {
    return authErrorResponse(error);
  }
}
