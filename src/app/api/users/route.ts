import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const weight = Number(body?.weight);

  if (!name || !Number.isFinite(weight) || weight <= 0) {
    return NextResponse.json({ error: "name y weight son requeridos" }, { status: 400 });
  }

  const goalWeight =
    body?.goalWeight !== undefined && body?.goalWeight !== null && body?.goalWeight !== ""
      ? Number(body.goalWeight)
      : undefined;

  const user = await prisma.user.create({
    data: {
      name,
      goalWeight: Number.isFinite(goalWeight) ? goalWeight : undefined,
      bodyWeights: { create: { weight } },
    },
  });

  return NextResponse.json({ id: user.id, name: user.name, goalWeight: user.goalWeight });
}
