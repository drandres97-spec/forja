import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);

    const [bodyWeights, sessions, records, unlocked] = await Promise.all([
      prisma.bodyWeightEntry.findMany({ where: { userId: user.id }, orderBy: { date: "asc" } }),
      prisma.workoutSession.findMany({
        where: { userId: user.id },
        orderBy: { date: "asc" },
        include: { exercises: { include: { sets: true }, orderBy: { order: "asc" } } },
      }),
      prisma.personalRecord.findMany({ where: { userId: user.id } }),
      prisma.unlockedAchievement.findMany({ where: { userId: user.id } }),
    ]);

    const payload = {
      exportedAt: new Date().toISOString(),
      app: "FORJA",
      version: 1,
      profile: { name: user.name, goalWeight: user.goalWeight, createdAt: user.createdAt },
      bodyWeights,
      sessions,
      personalRecords: records,
      unlockedAchievements: unlocked,
    };

    const filenameSafeName = user.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-") || "usuario";
    const fecha = new Date().toISOString().slice(0, 10);

    return new NextResponse(JSON.stringify(payload, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="forja-respaldo-${filenameSafeName}-${fecha}.json"`,
      },
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
