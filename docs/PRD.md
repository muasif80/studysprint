# StudySprint PRD

**Status:** ready-for-agent
**Date:** 2026-12-21
**Source:** `docs/grill-me.md` (grilling record). Written with `/mattpocock-skills:to-spec`.
**Vocabulary:** `GLOSSARY.md`. **Decisions:** `docs/adr/`.

## Problem Statement

Students who want to memorise facts (vocabulary, definitions, formulas) write questions on one
side of a card and answers on the other, then test themselves. On paper the pile is hard to keep
in order: cards you already know come up as often as cards you keep missing, so time is wasted on
the easy ones and the hard ones get no extra attention. StudySprint is for one learner (or a
small group sharing a link) who wants a web page where decks of cards live, where studying is one
tap at a time on a phone, and where the cards they miss come back first without any manual sorting.

## Solution

A small web app with three screens. The deck list, where a learner creates decks and sees how many
cards each has. The deck page, where cards are added (front and back) and listed with their box.
Study mode, where the deck's cards are shown one at a time, lowest box first: the front is shown,
the learner reveals the back, then taps Got it or Missed it. Got it promotes the card one box (up
to 5), Missed it demotes it to box 1, and the change is saved at once. After the last card a
summary shows the session's counts. There is no login: everyone who opens the site shares the same
decks. Data lives in Supabase Postgres and is only ever touched from server code.

## User Stories

1. As a learner, I want to create a deck with a name, so that I can group cards by subject.
2. As a learner, I want to see all my decks in a list, newest first, so that I can pick what to study.
3. As a learner, I want each deck in the list to show its card count, so that I can see which decks are empty or thin.
4. As a learner, I want to be told when a deck name is empty or too long, so that I can fix it before saving.
5. As a learner, I want to open a deck and see every card with its front, back and box, so that I know what is in it.
6. As a learner, I want to add a card with a front (question) and a back (answer), so that I can build up the deck.
7. As a learner, I want new cards to start in box 1, so that unseen cards are studied first.
8. As a learner, I want to be told exactly which field is wrong when a card fails validation, so that I can correct it quickly.
9. As a learner, I want to start studying a deck from its page, so that studying is one tap away.
10. As a learner, I want study mode to show the lowest-box cards first, so that the cards I know least get my attention first.
11. As a learner, I want to see only the front at first and reveal the back myself, so that I actually try to recall the answer.
12. As a learner, I want to grade myself with Got it or Missed it after revealing, so that the app does not have to understand my typing.
13. As a learner, I want a correct answer to move the card up one box and a wrong answer to send it back to box 1, so that the deck sorts itself by how well I know each card.
14. As a learner, I want every answer saved immediately, so that closing the tab mid-session loses nothing.
15. As a learner, I want each card shown once per session and a summary at the end, so that a session always finishes.
16. As a learner, I want to study the same deck again straight from the summary, so that I can do another pass.
17. As a learner, I want the deck page to show how many cards sit in each box, so that I can see progress without a statistics page.
18. As a learner, I want to be stopped from studying an empty deck with a clear message, so that I am not shown a blank screen.
19. As a learner on a phone, I want every screen to work in one column with large tap targets, so that I can study on the bus.
20. As the site owner, I want the database to be unreachable from the browser, so that strangers cannot write to my tables from a script.
21. As the site owner, I want secrets to live only in environment variables, so that nothing sensitive is ever committed.

## Acceptance Criteria

Each criterion is observable through the UI or the test suite. Messages are exact strings.

### Decks

- **AC-D1** Submitting the New deck form with name "Spanish verbs" shows "Spanish verbs" in the deck list with "0 cards".
- **AC-D2** Submitting the form with an empty name shows "Deck name is required" and saves nothing.
- **AC-D3** Submitting the form with a whitespace-only name is treated as empty and shows "Deck name is required".
- **AC-D4** Submitting a name of 81 characters shows "Deck name must be 80 characters or fewer" and saves nothing. A name of exactly 80 characters is accepted.
- **AC-D5** Decks are listed newest first.
- **AC-D6** Reloading the page still shows the decks (they are persisted in Supabase, not in memory).

### Cards

- **AC-C1** On a deck page, submitting front "hola" and back "hello" shows the card in the deck's card list in box 1, and the deck list now shows "1 card".
- **AC-C2** Submitting with an empty front shows "Front is required" and saves nothing.
- **AC-C3** Submitting with an empty back shows "Back is required" and saves nothing.
- **AC-C4** Submitting a back of 201 characters shows "Back must be 200 characters or fewer" and saves nothing. The same rule applies to the front with "Front must be 200 characters or fewer". Exactly 200 characters is accepted.
- **AC-C5** Fronts and backs are trimmed before validation and before saving; a whitespace-only front counts as empty.
- **AC-C6** If both fields are invalid, both messages are shown at once, each under its own field.

### Study

- **AC-S1** Starting study on a deck whose cards are in boxes 3, 1 and 2 shows the box-1 card first, then the box-2 card, then the box-3 card.
- **AC-S2** Two cards in the same box are shown oldest first.
- **AC-S3** Only the front is visible at first. After tapping Reveal, the back is visible and the Got it and Missed it buttons appear. The buttons are not present before Reveal.
- **AC-S4** Tapping Got it on a card in box 2 stores box 3 for that card.
- **AC-S5** Tapping Got it on a card in box 5 leaves it in box 5.
- **AC-S6** Tapping Missed it on a card in box 4 stores box 1 for that card.
- **AC-S7** Each card is shown exactly once per session, in the order fixed when the session started.
- **AC-S8** After the last card, a summary shows the number of Got it and Missed it answers and offers "Study again" and "Back to deck".
- **AC-S9** Reloading the study page starts a new session from the current stored boxes; earlier answers are already saved.
- **AC-S10** On a deck with no cards, the Study button is disabled and reads "Add a card first".
- **AC-S11** The deck page shows a count of cards per box (boxes 1 to 5).

### Security and delivery

- **AC-X1** The Supabase secret key is read only in server code. No client component imports the Supabase client. Searching the built client bundle for the key finds nothing.
- **AC-X2** Row level security is enabled on `decks` and `cards` with no policies. A request with the anon key returns no rows and cannot insert.
- **AC-X3** `.env*` is ignored by git. The repository contains no `.env` file and no key.
- **AC-X4** `npm test` passes with at least 6 tests, including the six listed in Testing Decisions.
- **AC-X5** On the live Vercel URL a visitor can create a deck, add cards and study them end to end.

## Leitner Rules (exact)

1. Boxes are integers from 1 to 5. Every new card starts in box 1.
2. **Got it** (correct): the card's box becomes `min(box + 1, 5)`. A card in box 5 stays in box 5.
3. **Missed it** (wrong): the card's box becomes `1`, whatever box it was in.
4. **Study order**: all cards in the deck sorted by box ascending, then by created_at ascending,
   then by id ascending. The next card is the first card in that order that has not been shown
   this session. Given cards in boxes 3, 1, 2, the next card is the box-1 card.
5. The order is fixed when the session starts. An answer changes the card's stored box but does
   not move any card within the current session.
6. Each card is shown exactly once per session. The session ends after the last card.
7. Boxes do not schedule cards: there are no due dates or intervals. Every card is eligible every session.
8. Every answer is saved immediately. The server computes the new box from the stored box; the
   client never sends a box number.

## Data Model

Two tables in Supabase Postgres. Row level security is enabled on both and no policies are
created, so only the server (using the secret key) can read or write (ADR 0001).

**decks**

| Column     | Type        | Rules                                              |
| ---------- | ----------- | -------------------------------------------------- |
| id         | uuid        | primary key, default gen_random_uuid()             |
| name       | text        | not null, length between 1 and 80                  |
| created_at | timestamptz | not null, default now()                            |

**cards**

| Column     | Type        | Rules                                                          |
| ---------- | ----------- | -------------------------------------------------------------- |
| id         | uuid        | primary key, default gen_random_uuid()                         |
| deck_id    | uuid        | not null, references decks(id) on delete cascade               |
| front      | text        | not null, length between 1 and 200                             |
| back       | text        | not null, length between 1 and 200                             |
| box        | int         | not null, default 1, between 1 and 5                           |
| created_at | timestamptz | not null, default now()                                        |

Index: `cards (deck_id, box, created_at)` to serve the study order and the per-box counts.

```sql
create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_box_created_idx on cards (deck_id, box, created_at);

alter table decks enable row level security;
alter table cards enable row level security;
```

## Implementation Decisions

- Next.js App Router with TypeScript and Tailwind, deployed on Vercel, npm as the package manager.
- Three routes: the deck list (home), one deck page per deck, and one study page per deck.
- Reads happen in server components. Writes happen in server actions. After a write the affected
  pages are revalidated so the list reflects the change.
- A single server-only Supabase client module reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from
  `process.env`. Nothing else constructs a client. Client components never import it.
- A small data access module wraps the queries the pages need: list decks with card counts, create
  a deck, get a deck with its cards, create a card, update a card's box, count cards per box.
- The Leitner logic is a pure module with two responsibilities: compute the new box from the
  current box and the answer, and order a list of cards for study. The study server action loads
  the card, applies the rule, stores the result and returns the new box.
- Validation is a pure module. It trims input, returns either the clean values or a map of field
  errors with the exact messages above, and is called by every server action before any write.
- Forms use `useActionState` so field errors render under the field without a full page error.
- The study page is a client component that receives the ordered cards from a server component,
  tracks the session in local state (current index, revealed flag, counts) with a small pure
  reducer, and calls the answer server action on each grade.
- Packages beyond the scaffold: `@supabase/supabase-js` and `vitest`. No others without asking.
- The database schema lives in the repo as a SQL migration file so it is reviewable and repeatable.

## Testing Decisions

A good test here checks behaviour through a public function with an expected value that comes
from the spec, not from re-running the implementation. Tests use Vitest and sit beside the module
they test. Components and Supabase calls are not unit tested; they are checked by hand in dev and
on the live URL (AC-X5).

**Seams (agreed before any code):**

1. **Leitner module.** `applyAnswer(box, answer)` returns the new box. `orderForStudy(cards)`
   returns the cards in study order. Catches wrong promotion, demotion and ordering. Misses
   nothing the spec cares about, since the UI only replays what these return.
2. **Validation module.** `validateDeckName(input)` and `validateCard(input)` return either clean
   data or field errors. Catches missing, blank and over-long input and wrong messages. Misses
   form wiring, which is checked by hand.
3. **Study session reducer.** `reduceSession(state, event)` for reveal, answer and restart.
   Catches the "buttons before reveal" and "card shown twice" bugs without a browser.

**Required tests (from the brief), all at seam 1 or 2:**

| Logic          | Test                                                                  |
| -------------- | --------------------------------------------------------------------- |
| Correct answer | A card in box 2 answered correctly moves to box 3                     |
| Top box        | A card in box 5 answered correctly stays in box 5                     |
| Wrong answer   | A card in box 4 answered wrong goes to box 1                          |
| Study order    | Given cards in boxes 3, 1, 2, the next card is the box-1 card         |
| Validation     | A card with an empty front is rejected with "Front is required"       |
| Validation     | A card with a 201-character back is rejected                          |

Further tests: new card default box, same-box tie broken by created_at then id, whitespace-only
front rejected, exactly 200 characters accepted, deck name limits, reducer hides grading before
reveal and ends the session after the last card.

## Out of Scope

- Login, accounts, per-user data, sharing or permissions of any kind.
- Editing or deleting cards. Deleting decks (stretch goal only, with a confirmation step).
- Images, audio, rich text, Markdown, import or export (CSV, Anki).
- Due dates, review intervals or any scheduling beyond box order.
- Statistics pages, charts, streaks, reminders, notifications.
- Typed answers, fuzzy matching, hints.
- Search, tags, shuffle, keyboard shortcuts, dark mode toggle.
- Offline support, PWA, native apps.
- Any paid service or API key other than Supabase.

## Further Notes

- Time budget is about 2 hours in total; if it runs over, features are cut, never the steps
  (PRD, tickets, tests, git, deploy, reflection).
- Deploy happens right after the first ticket so every later push redeploys itself.
- Stretch goals, only after everything is live: delete a deck with an "Are you sure?" step, a
  GitHub Action running `npm test` on every push, a code review pass on each branch.
- Supabase pauses free projects after inactivity; if the live app stops working weeks later,
  restore the project from the Supabase dashboard.
