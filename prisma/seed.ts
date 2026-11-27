import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const games = [
    { slug: "tic-tac-toe", title: "Tic-Tac-Toe", description: "A timeless strategy classic. Play against a friend or the computer." },
    { slug: "pong-pro", title: "Pong Pro", description: "A fast retro paddle duel. Keep the ball in play and chase the high score." },
  ];
  for (const game of games) await prisma.game.upsert({ where: { slug: game.slug }, update: game, create: game });
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
