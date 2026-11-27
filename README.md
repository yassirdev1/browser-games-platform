# Browser Games Platform

A clean, dark-mode browser arcade MVP featuring two playable classics and a global leaderboard.

## Features
- **Tic-Tac-Toe** — play against a simple random-move computer or a second player; tracks wins and draws.
- **Pong Pro** — HTML5 Canvas paddle game with W/S and arrow-key controls; first to five points wins.
- **Leaderboard** — global top 10 scores with graceful empty-database handling.
- **Scores API** — validated GET and POST Route Handlers. Guest score submission is supported.

> Authentication is intentionally not included in this MVP. The `User` model is ready for a future sign-in flow; current scores are saved as guests.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, Prisma ORM, PostgreSQL, React, HTML5 Canvas.

## Local setup
1. Install Node.js 20.9+ and PostgreSQL.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set your PostgreSQL connection string:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/arcade_db"
   ```
4. Create the database, generate Prisma Client and apply the schema:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3000.

## Environment
`.env` and `.env.local` are ignored by Git. Never commit database credentials. `.env.example` contains a placeholder only.

## API
- `GET /api/scores` — top 10 scores; optional `?game=tic-tac-toe` filter.
- `POST /api/scores` — JSON body: `{ "gameSlug": "pong-pro", "value": 4 }`.

## Scripts
- `npm run dev` — development server
- `npm run lint` — ESLint
- `npm run build` — production build

## License
MIT. See [LICENSE](./LICENSE).