import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { validateScorePayload } from "@/lib/score-validation";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const gameSlug = request.nextUrl.searchParams.get("game");
  try {
    const scores = await prisma.score.findMany({
      where: gameSlug ? { game: { slug: gameSlug } } : undefined,
      include: {
        game: { select: { slug: true, title: true } },
        user: { select: { username: true } },
      },
      orderBy: [{ value: "desc" }, { createdAt: "asc" }],
      take: 10,
    });
    return NextResponse.json({ scores });
  } catch {
    return NextResponse.json({ scores: [], unavailable: true });
  }
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const validation = validateScorePayload(body);
  if (!validation.success) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const game = await prisma.game.findUnique({ where: { slug: validation.data.gameSlug } });
    if (!game) return NextResponse.json({ error: "Game not found" }, { status: 404 });

    const score = await prisma.score.create({
      data: { value: validation.data.value, gameId: game.id },
      select: { id: true, value: true, createdAt: true },
    });
    return NextResponse.json({ score }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Database unavailable. Configure DATABASE_URL and run migrations." },
      { status: 503 },
    );
  }
}
