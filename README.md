# StudySprint

[![CI](https://github.com/muasif80/studysprint/actions/workflows/ci.yml/badge.svg)](https://github.com/muasif80/studysprint/actions/workflows/ci.yml)

A small flashcard app. Create decks, add cards (question on the front, answer on the back) and
study them with Leitner boxes: a right answer moves a card up a box (max 5), a wrong answer
sends it back to box 1, and lower boxes are shown first.

The app has no AI inside it and uses no paid service. The point of the project is the
engineering process around it: PRD first, tickets, tests, git, and a live deploy.

## Documents

- PRD: [docs/PRD.md](docs/PRD.md)
- Grilling record that fed the PRD: [docs/grill-me.md](docs/grill-me.md)
- Tickets: [docs/tickets/](docs/tickets/)
- Glossary: [GLOSSARY.md](GLOSSARY.md)
- Decisions: [docs/adr/](docs/adr/)

## Stack

Next.js (App Router, TypeScript), Tailwind CSS, Supabase Postgres, Vitest. Deployed on Vercel.
Package manager: npm.

## Run it locally

1. `npm install`
2. Create a Supabase project and run the SQL in `supabase/migrations/` (or `supabase db push`).
3. Create `.env.local` with two lines (never commit this file):

   ```
   SUPABASE_URL=https://<your-project-ref>.supabase.co
   SUPABASE_SECRET_KEY=<your secret key>
   ```

4. `npm run dev` and open http://localhost:3000

## Commands

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm test`      | Run the Vitest suite                 |
| `npm run lint`  | Run ESLint                           |
| `npm run build` | Production build                     |

## Live URL

https://studysprint-livid.vercel.app

Hosted on Vercel, data in Supabase. `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel
environment variables (production and preview) and never appear in this repository.
