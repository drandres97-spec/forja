import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";

const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS_THRESHOLD = 7;
const SESSIONS_THRESHOLD = 20;

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const sessionCount = await prisma.workoutSession.count({ where: { userId: user.id } });
    const sessionsSinceBackup = sessionCount - user.lastBackupSessionCount;
    const daysSinceBackup = user.lastBackupAt ? (Date.now() - user.lastBackupAt.getTime()) / DAY_MS : Infinity;

    const shouldSuggest =
      sessionCount > 0 && (sessionsSinceBackup >= SESSIONS_THRESHOLD || daysSinceBackup >= DAYS_THRESHOLD);

    return NextResponse.json({
      shouldSuggest,
      sessionsSinceBackup,
      lastBackupAt: user.lastBackupAt,
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
