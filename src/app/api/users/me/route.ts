import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const [latestWeight, sessionCount] = await Promise.all([
      prisma.bodyWeightEntry.findFirst({ where: { userId: user.id }, orderBy: { date: "desc" } }),
      prisma.workoutSession.count({ where: { userId: user.id } }),
    ]);
    return NextResponse.json({
      id: user.id,
      name: user.name,
      goalWeight: user.goalWeight,
      currentWeight: latestWeight?.weight ?? null,
      sessionCount,
      lastBackupAt: user.lastBackupAt,
      lastBackupSessionCount: user.lastBackupSessionCount,
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const body = await request.json().catch(() => ({}));
    const data: { name?: string; goalWeight?: number | null } = {};
    if (typeof body.name === "string" && body.name.trim()) data.name = body.name.trim();
    if (body.goalWeight === null) data.goalWeight = null;
    else if (body.goalWeight !== undefined && Number.isFinite(Number(body.goalWeight))) {
      data.goalWeight = Number(body.goalWeight);
    }
    const updated = await prisma.user.update({ where: { id: user.id }, data });
    return NextResponse.json({ id: updated.id, name: updated.name, goalWeight: updated.goalWeight });
  } catch (error) {
    return authErrorResponse(error);
  }
}
