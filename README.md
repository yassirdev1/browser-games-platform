# Browser Games Platform

A dark-mode browser arcade MVP with two playable games and a global leaderboard.

## Overview

Play quick browser games without downloads. The home page links to Tic-Tac-Toe and Pong Pro, with a leaderboard for submitted scores.

![Arcade home page](./docs/screenshots/home.png)

## Features

- **Tic-Tac-Toe:** Play against a simple computer opponent or a second player; track wins and draws.
- **Pong Pro:** HTML5 Canvas paddle game with W/S and arrow-key controls.
- **Leaderboard:** Global top scores with graceful empty-database handling.
- **Scores API:** Validated GET and POST Route Handlers; guest score submission.
- Authentication is not included in this MVP; scores are stored as guest submissions.

### Tic-Tac-Toe
![Tic-Tac-Toe gameplay](./docs/screenshots/tic-tac-toe.png)

### Pong Pro
![Pong Pro gameplay](./docs/screenshots/pong-pro.png)

### Gameplay preview
![Browser Arcade gameplay preview](./docs/screenshots/demo.gif)

## Tech Stack

Next.js App Router, TypeScript, React, Tailwind CSS, Prisma ORM, PostgreSQL, HTML5 Canvas.

## Local Setup

1. Install Node.js 20.9+ and PostgreSQL.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and set your PostgreSQL connection string:

   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/arcade_db"
   ```

4. Create the database, generate Prisma Client, apply migrations, and seed the games:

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

## Live Demo

**[Play Browser Arcade](https://browser-games-platform.vercel.app)**

The leaderboard and score API need a configured PostgreSQL `DATABASE_URL` and migrated database to persist scores.

## Environment and API

`.env` and `.env.local` are ignored by Git. Never commit database credentials. `.env.example` contains a placeholder only.

- `GET /api/scores` — top 10 scores; optional `?game=tic-tac-toe` filter.
- `POST /api/scores` — JSON body: `{ "gameSlug": "pong-pro", "value": 4 }`.

## Scripts

- `npm run dev` — development server
- `npm run lint` — ESLint
- `npm run build` — production build

## License

MIT. See [LICENSE](./LICENSE).
