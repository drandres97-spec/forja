import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { USER_HEADER } from "@/lib/constants";

export class UnauthorizedError extends Error {
  constructor() {
    super("missing or unknown forja user");
    this.name = "UnauthorizedError";
  }
}

export function getUserId(request: NextRequest): string {
  const id = request.headers.get(USER_HEADER);
  if (!id) throw new UnauthorizedError();
  return id;
}

export async function requireUser(request: NextRequest) {
  const id = getUserId(request);
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new UnauthorizedError();
  return user;
}

export function authErrorResponse(error: unknown): NextResponse {
  if (error instanceof UnauthorizedError) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  throw error;
}
