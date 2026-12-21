# Reflection

Five short answers, as asked in Part 8 of the brief.

## 1. Which /grill-me recommendation did you disagree with, and why?

I disagreed with the Question 2 advice to loop missed cards back into the same session, and kept a single pass because it matches the per-answer Leitner rule, is simple to test, and a missed card lands in box 1 so it comes first next time anyway. I also refused the Question 7 advice to use the public anon key with open RLS policies, so the browser never talks to the database.

## 2. What did you cut from scope, and why?

I cut accounts, editing and deleting cards, due dates, tags, search and the delete-deck stretch goal, because each adds screens and tests without changing what is graded: decks, cards, the Leitner rules and a live deploy. The cuts are recorded in docs/grill-me.md and in the PRD out-of-scope list.

## 3. Name one bug or mistake that a test or git diff caught (or would have caught).

Code review caught that validation used `.length`, which counts UTF-16 units, so an 80 emoji deck name was rejected as 160 characters; I wrote the failing test first, then switched to `Array.from(s).length`. The same review found that `npm run build` only passed because my `.env.local` was present, which I fixed by marking the deck list as request-time rendering.

## 4. What's the difference between your CLAUDE.md rules and a skill like tdd?

CLAUDE.md is always on and holds the rules every session must keep, such as secrets only from process.env and ask before adding a package. A skill like tdd is a procedure I invoke for one task that says how to do that work in order, so rules say what must stay true and skills say how to carry out a job.

## 5. Why must .env.local never be committed, and where do the keys live in production?

`.env.local` holds SUPABASE_SECRET_KEY, which bypasses row level security, so anyone who finds it in a public repo can read or wipe the database, and git history keeps it even after a delete. In production the values live in the Vercel project environment variables, and server code reads them from `process.env` at request time.
