import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authErrorResponse, requireUser } from "@/lib/current-user";
import { runAchievementEngine, updatePersonalRecords } from "@/lib/achievement-engine";

interface IncomingSet {
  setNumber: number;
  weight: number;
  reps: number;
  rpe?: number | string | null;
}

interface IncomingExercise {
  exerciseId: string;
  exerciseName: string;
  order: number;
  sets: IncomingSet[];
}

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get("limit") ?? 50);
    const sessions = await prisma.workoutSession.findMany({
      where: { userId: user.id },
      orderBy: { date: "desc" },
      take: Number.isFinite(limit) ? limit : 50,
      include: { exercises: { include: { sets: true }, orderBy: { order: "asc" } } },
    });
    return NextResponse.json({ sessions });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const body = await request.json().catch(() => null);

    const day = typeof body?.day === "string" ? body.day : "";
    const note = typeof body?.note === "string" && body.note.trim() ? body.note.trim() : null;
    const exercises: IncomingExercise[] = Array.isArray(body?.exercises) ? body.exercises : [];

    if (!day || exercises.length === 0) {
      return NextResponse.json({ error: "day y exercises son requeridos" }, { status: 400 });
    }

    const cleanExercises = exercises
      .map((e) => ({
        exerciseId: String(e.exerciseId),
        exerciseName: String(e.exerciseName ?? e.exerciseId),
        order: Number(e.order) || 0,
        sets: (Array.isArray(e.sets) ? e.sets : [])
          .filter((s) => Number.isFinite(Number(s.weight)) && Number.isFinite(Number(s.reps)))
          .map((s, idx) => ({
            setNumber: Number(s.setNumber) || idx + 1,
            weight: Number(s.weight),
            reps: Number(s.reps),
            rpe: s.rpe !== undefined && s.rpe !== null && s.rpe !== "" ? Number(s.rpe) : null,
          })),
      }))
      .filter((e) => e.sets.length > 0);

    if (cleanExercises.length === 0) {
      return NextResponse.json({ error: "la sesión no tiene series registradas" }, { status: 400 });
    }

    const totalVolume = cleanExercises.reduce(
      (sum, e) => sum + e.sets.reduce((s, set) => s + set.weight * set.reps, 0),
      0
    );

    const date = new Date();

    const session = await prisma.workoutSession.create({
      data: {
        userId: user.id,
        day,
        date,
        note,
        totalVolume,
        exercises: {
          create: cleanExercises.map((e) => ({
            exerciseId: e.exerciseId,
            exerciseName: e.exerciseName,
            order: e.order,
            sets: { create: e.sets },
          })),
        },
      },
      include: { exercises: { include: { sets: true } } },
    });

    const prBeaten = await updatePersonalRecords(
      user.id,
      cleanExercises.map((e) => ({ exerciseId: e.exerciseId, sets: e.sets })),
      date
    );
    const newlyUnlocked = await runAchievementEngine(user.id, prBeaten);

    return NextResponse.json({ session, newlyUnlocked });
  } catch (error) {
    return authErrorResponse(error);
  }
}
