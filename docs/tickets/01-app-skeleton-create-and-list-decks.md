# 01: App skeleton, create a deck, list decks

**What to build:** A visitor opens the home page and sees StudySprint, a New deck form and the
list of decks, newest first, each with its card count (0 for now). Typing a name and submitting
saves the deck in Supabase and it appears in the list. An empty, whitespace-only or over-long name
shows the exact message from the PRD and saves nothing. This ticket also lays the foundation the
other tickets stand on: the Next.js app with Tailwind, Vitest wired to `npm test`, the database
schema as a migration file applied to the Supabase project, the server-only Supabase client, and
the data access module for decks.

**Blocked by:** None (can start immediately).

**Status:** done

- [x] Home page lists decks newest first with "N cards" (or "1 card") next to each (AC-D5).
- [x] Submitting "Spanish verbs" shows it in the list with "0 cards" (AC-D1).
- [x] Empty or whitespace-only name shows "Deck name is required" and saves nothing (AC-D2, AC-D3).
- [x] 81-character name shows "Deck name must be 80 characters or fewer"; 80 is accepted (AC-D4).
- [x] Decks survive a reload because they are stored in Supabase (AC-D6).
- [x] Schema (decks, cards, index, RLS enabled, no policies) lives in a migration file in the repo and is applied to the project (AC-X2).
- [x] Supabase client is server-only, built lazily from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, and never imported by a client component (AC-X1).
- [x] `npm test` runs Vitest and passes with the deck name validation tests (7 tests).
- [x] `npm run build` passes without Supabase environment variables present.
- [x] `.env*` is ignored; `git status` never shows `.env.local` (AC-X3).

## Comments

- Seams for this ticket (agreed in the PRD): validation module only. Supabase calls are checked by hand.
- 2026-12-21: built on branch `ticket-1`. Tests were written first (red: module not found), then
  `validateDeckName` made them green (7 tests). Lint and `next build` pass. Verified in a real
  browser with Playwright against the dev server: empty name and 81-character name show the exact
  messages, a valid deck appears with "0 cards", the input clears, and the deck survives a reload.
- Gotcha found on the way: `supabase projects api-keys` masks the secret key unless `--reveal` is
  passed; the masked value produces "Invalid API key" from PostgREST.
- Review finding (ticket 3 review, 2026-12-21): the build without env vars actually failed, because
  the deck list was prerendered at build time and tried to reach Supabase. Fixed by calling
  `connection()` in the deck list so it renders at request time. Verified by copying the repo
  (without `.env.local`) to a scratch folder and running `next build` with `SUPABASE_URL` and
  `SUPABASE_SECRET_KEY` unset: exit 0, all routes build.
