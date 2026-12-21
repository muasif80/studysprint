# Grilling record: StudySprint

Produced with `/mattpocock-skills:grill-me` (which runs the `grilling` skill) on 2026-12-21.
This is the raw material for `docs/PRD.md`. Decisions here are binding; the PRD restates them.

## Opening prompt

> I want to build StudySprint, a flashcard app. Users create decks, add cards (front = question,
> back = answer), and study a deck. Study mode uses Leitner boxes: a correct answer moves the card
> up one box (max 5), a wrong answer sends it back to box 1, and lower boxes are shown first.
> Stack: Next.js on Vercel, Supabase Postgres. No login, no AI. This is a 2-hour assignment, so
> keep the MVP tiny. Ask at most 8 questions, the ones with the biggest impact on scope.

## Round 1 (the whole frontier, 8 questions)

❓ **Q1** - **Who owns a deck when there is no login?**: Without accounts, either every visitor
sees the same decks (one shared space), or we fake identity with a browser cookie so each browser
sees only its own decks.

➡️ Recommended: one shared space. Everyone who opens the site sees and can study every deck.
A cookie identity is invisible state that breaks the moment you open another browser, and it adds
a column, a middleware and a test surface for no grading benefit.

**Answer: yes.** One shared space.

---

❓ **Q2** - **What is a study session?**: Option A, a mastery loop: keep cycling through the deck,
re-queueing every card you miss, until every card has been answered correctly once this session.
Option B, a single pass: each card is shown exactly once, lowest box first, then a summary.

➡️ Recommended: Option A, the mastery loop. It feels like "real" studying and you leave the session
having got everything right at least once.

**Answer: no, I want Option B, the single pass.** Three reasons. First, a session must always end:
with a mastery loop one card you keep missing traps you forever, and on a phone that is where people
quit. Second, progress is saved after every answer anyway, so a card you missed is in box 1 and is
the first thing you see next session; the loop buys nothing the boxes don't already give. Third,
"which card is next" stays a pure function of the box order, which is exactly the function the
assignment wants tested ("given cards in boxes 3, 1, 2, the next card is the box-1 card"). A
mastery loop makes that function depend on session history and is harder to test and to explain.

---

❓ **Q3** - **Order inside the same box?**: When several cards share the lowest box, which comes
first? Options: creation order (oldest first), random shuffle, or most recently missed first.

➡️ Recommended: creation order, oldest first. Deterministic, trivially testable, and the user can
predict it. Shuffle is a one-line stretch goal later.

**Answer: yes.** Oldest first, with id as a final tie-break so the order is total.

---

❓ **Q4** - **Do boxes schedule cards (due dates) or only order them?**: Classic Leitner reviews
box 1 daily, box 2 every 2 days, and so on. That needs a `last_reviewed_at` column, "due" logic,
and a notion of "nothing due today".

➡️ Recommended: no scheduling in the MVP. Every card is eligible every session; the box only decides
the order. Due dates are a later feature.

**Answer: yes.** Boxes order, they do not schedule.

---

❓ **Q5** - **How is an answer graded?**: Self-graded (reveal the back, then tap "Got it" or
"Missed it") versus typed answers compared to the back (exact match, or fuzzy).

➡️ Recommended: self-graded. Typed answers need normalisation rules (case, accents, punctuation)
that are a product of their own, and most flashcard apps are self-graded anyway.

**Answer: yes.** Reveal, then Got it / Missed it. The grading buttons are hidden until reveal.

---

❓ **Q6** - **When is an answer saved?**: Save each answer immediately with a server action, or
hold the results in memory and write them all at the end of the session.

➡️ Recommended: save immediately. A refresh or a closed tab then loses at most nothing, and the end
of session needs no "save" step that can fail.

**Answer: yes.** Immediately, one server action per answer. The server computes the new box from
the stored box; the browser never sends a box number.

---

❓ **Q7** - **Where does the app talk to Supabase?**: Option A, from the browser with the anon key
and row level security policies that allow public read and write (no server code at all). Option B,
only from Next.js server code using the secret key, with RLS on and no policies.

➡️ Recommended: Option A. Fewer moving parts for a 2-hour build: no server actions, no env var on
Vercel beyond the public pair.

**Answer: no, Option B.** A public write policy means anyone with the project URL can insert or
delete rows from a script, not just from our pages; a "no login" app with open tables is a spam
magnet. The project rules already say the secret key is server-only and validation happens on the
server, so server actions are not extra work, they are the plan. Recorded as ADR 0001.

---

❓ **Q8** - **Limits and empty states?**: Deck name 1 to 80 characters; card front and back 1 to
200 characters each; whitespace-only counts as empty; a deck with no cards cannot be studied.

➡️ Recommended: yes to all, with exact messages: "Deck name is required", "Deck name must be 80
characters or fewer", "Front is required", "Front must be 200 characters or fewer", "Back is
required", "Back must be 200 characters or fewer", and a disabled Study button reading
"Add a card first".

**Answer: yes.** Those exact strings go into the tests.

## Stop grilling: decisions and open questions

### Decisions made

1. One shared space; no identity of any kind.
2. A study session is a single pass: every card once, lowest box first, then a summary.
3. Within a box: oldest card first, id as the final tie-break.
4. Boxes order cards; they do not schedule them. No due dates.
5. Self-graded: reveal, then Got it or Missed it. Grading buttons hidden until reveal.
6. Got it: box becomes min(box + 1, 5). Missed it: box becomes 1. New cards start in box 1.
7. Every answer is saved immediately by a server action; the server computes the new box.
8. All database access is server-only with the secret key; RLS on, no policies (ADR 0001).
9. Limits: deck name 1 to 80, front and back 1 to 200, trimmed, whitespace-only is empty.
10. Exact validation messages as listed in Q8.
11. Empty deck: Study is disabled and reads "Add a card first".

### Open questions, with recommended defaults (all accepted)

- Deck list order: newest deck first.
- Deck list shows the number of cards in each deck.
- Duplicate deck names: allowed (no uniqueness rule).
- End of session: a summary with Got it and Missed it counts, plus "Study again" and "Back to deck".
- Session order is fixed when the session starts; answers during the session do not reorder it.
- Reloading mid-session: starts a fresh session from the current boxes (nothing is lost).
- Mobile: single column, tap targets at least 44 px, works at 360 px wide.
- Keyboard shortcuts, search, shuffle: not in the MVP.

## Scope cut (Part 2.2 of the brief)

Checked the decision list against the mandatory cut list. None of these are in:

- Login, accounts or sharing between users: out.
- Editing or deleting decks or cards: out (deck delete is a stretch goal only).
- Images, rich text, import or export: out.
- Statistics pages, charts, streaks, reminders: out. (A per-box count on the deck page is the one
  small exception, taken from the brief's own stretch list, and only after everything else is live.)
- Anything needing a paid service or an API key other than Supabase: out.

Also cut by us: due dates, keyboard shortcuts, search, shuffle, card editing, dark mode toggle.
