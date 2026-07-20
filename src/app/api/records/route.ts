import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";
import { findExerciseName } from "@/lib/routine";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const records = await prisma.personalRecord.findMany({
      where: { userId: user.id },
      orderBy: { date: "desc" },
    });
    return NextResponse.json({
      records: records.map((r) => ({
        exerciseId: r.exerciseId,
        exerciseName: findExerciseName(r.exerciseId) ?? r.exerciseId,
        weight: r.weight,
        reps: r.reps,
        date: r.date,
      })),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
