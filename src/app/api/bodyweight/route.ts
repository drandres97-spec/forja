import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";
import { runAchievementEngine } from "@/lib/achievement-engine";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const entries = await prisma.bodyWeightEntry.findMany({
      where: { userId: user.id },
      orderBy: { date: "asc" },
    });
    return NextResponse.json({ entries, goalWeight: user.goalWeight });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const body = await request.json().catch(() => ({}));
    const weight = Number(body?.weight);
    if (!Number.isFinite(weight) || weight <= 0) {
      return NextResponse.json({ error: "weight inválido" }, { status: 400 });
    }
    const date = body?.date ? new Date(body.date) : new Date();
    const entry = await prisma.bodyWeightEntry.create({ data: { userId: user.id, weight, date } });
    const newlyUnlocked = await runAchievementEngine(user.id, false);
    return NextResponse.json({ entry, newlyUnlocked });
  } catch (error) {
    return authErrorResponse(error);
  }
}
