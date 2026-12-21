# 01: App skeleton, create a deck, list decks

**What to build:** A visitor opens the home page and sees StudySprint, a New deck form and the
list of decks, newest first, each with its card count (0 for now). Typing a name and submitting
saves the deck in Supabase and it appears in the list. An empty, whitespace-only or over-long name
shows the exact message from the PRD and saves nothing. This ticket also lays the foundation the
other tickets stand on: the Next.js app with Tailwind, Vitest wired to `npm test`, the database
schema as a migration file applied to the Supabase project, the server-only Supabase client, and
the data access module for decks.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] Home page lists decks newest first with "N cards" (or "1 card") next to each (AC-D5).
- [ ] Submitting "Spanish verbs" shows it in the list with "0 cards" (AC-D1).
- [ ] Empty or whitespace-only name shows "Deck name is required" and saves nothing (AC-D2, AC-D3).
- [ ] 81-character name shows "Deck name must be 80 characters or fewer"; 80 is accepted (AC-D4).
- [ ] Decks survive a reload because they are stored in Supabase (AC-D6).
- [ ] Schema (decks, cards, index, RLS enabled, no policies) lives in a migration file in the repo and is applied to the project (AC-X2).
- [ ] Supabase client is server-only, built lazily from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, and never imported by a client component (AC-X1).
- [ ] `npm test` runs Vitest and passes with the deck name validation tests (at least 3).
- [ ] `npm run build` passes without Supabase environment variables present.
- [ ] `.env*` is ignored; `git status` never shows `.env.local` (AC-X3).

## Comments

- Seams for this ticket (agreed in the PRD): validation module only. Supabase calls are checked by hand.
