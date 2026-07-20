import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";
import { currentMonthChallengeProgress } from "@/lib/achievements";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const sessions = await prisma.workoutSession.findMany({
      where: { userId: user.id, date: { gte: monthStart, lt: monthEnd } },
      select: { date: true },
    });
    const progress = currentMonthChallengeProgress(
      sessions.map((s) => ({ id: "", day: "", date: s.date, totalVolume: 0, exercises: [] })),
      now
    );
    return NextResponse.json(progress);
  } catch (error) {
    return authErrorResponse(error);
  }
}
