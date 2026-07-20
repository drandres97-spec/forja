import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const sessionCount = await prisma.workoutSession.count({ where: { userId: user.id } });
    await prisma.user.update({
      where: { id: user.id },
      data: { lastBackupAt: new Date(), lastBackupSessionCount: sessionCount },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return authErrorResponse(error);
  }
}
