import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";
import { ACHIEVEMENTS } from "@/lib/achievements";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const unlocked = await prisma.unlockedAchievement.findMany({ where: { userId: user.id } });
    const unlockedMap = new Map(unlocked.map((u) => [u.achievementId, u.unlockedAt]));

    return NextResponse.json({
      achievements: ACHIEVEMENTS.map((a) => ({
        ...a,
        unlocked: unlockedMap.has(a.id),
        unlockedAt: unlockedMap.get(a.id) ?? null,
      })),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
