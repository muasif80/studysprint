# Reflection

Five short answers, as asked in Part 8 of the brief.

## 1. Which /grill-me recommendation did you disagree with, and why?

Question 2 recommended a mastery loop, where a card you miss comes back later in the same
session until you get it right. I chose a single pass instead: the brief defines Leitner as a
rule per answer, "each card once per session" is simple to test and to explain, and a missed card
lands in box 1 so it is the first card next time anyway. I also turned down the Question 7
recommendation to use the public anon key with permissive RLS policies; the secret key stays on
the server and the browser never talks to the database.

## 2. What did you cut from scope, and why?

No accounts or sign-in, no editing or deleting cards, no due dates or spaced-repetition
scheduling, no tags or search, and the optional delete-deck stretch goal. Each of those adds
screens and tests without changing the thing being graded: decks, cards, the Leitner rules, and a
working live deployment. The record of the cuts is in docs/grill-me.md and the PRD's out-of-scope
list.

## 3. Name one bug or mistake that a test or git diff caught (or would have caught).

The code review of the ticket 1 to 3 diff caught that validation measured length with
`.length`, which counts UTF-16 units, so a deck name of 80 emoji was rejected as 160 characters.
I wrote the test first (an 80 emoji name must pass, 81 must fail), watched it fail, then switched
to `Array.from(s).length`. The same review caught that `npm run build` only passed because my
`.env.local` was present; a clean build with no variables failed until the deck list was marked
as request-time rendering.

## 4. What's the difference between your CLAUDE.md rules and a skill like tdd?

CLAUDE.md is always on: it holds the constraints every session must respect (secrets only from
process.env, validate on the server, ask before adding a package, files under 200 lines). A skill
such as tdd is a procedure I invoke for one task; it tells Claude how to do that work in order
(write the failing test, make it pass, refactor) and then it is done. Rules say what must stay
true, skills say how to carry out a kind of job.

## 5. Why must .env.local never be committed, and where do the keys live in production?

`.env.local` holds SUPABASE_SECRET_KEY, which bypasses row level security, so anyone who finds it
in a public repo can read, change or wipe the whole database, and git history keeps it forever
even after a later delete. In production the two values live in the Vercel project's
environment variables (production and preview), and server code reads them through
`process.env` at request time.
