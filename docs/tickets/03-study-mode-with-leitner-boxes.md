# 03: Study mode with Leitner boxes

**What to build:** The deck page gets a Study button. Studying shows the deck's cards one at a
time, lowest box first (oldest first within a box). Only the front shows until the learner taps
Reveal; then the back and the Got it / Missed it buttons appear. Got it promotes the card one box
(never above 5), Missed it sends it to box 1, and the change is saved immediately by a server
action that computes the new box from the stored box. Each card appears once per session; after
the last card a summary shows the Got it and Missed it counts with "Study again" and "Back to
deck". An empty deck cannot be studied: the button is disabled and reads "Add a card first". The
deck page also shows how many cards sit in each box.

**Blocked by:** 02 (Add cards to a deck, with validation).

**Status:** done

- [x] Cards in boxes 3, 1, 2 are shown in the order 1, 2, 3 (AC-S1); same-box cards oldest first (AC-S2).
- [x] Front only until Reveal; after Reveal the back and both grading buttons appear; buttons absent before Reveal (AC-S3).
- [x] Got it on box 2 stores box 3; Got it on box 5 stays 5; Missed it on box 4 stores 1 (AC-S4, AC-S5, AC-S6).
- [x] Each card shown exactly once per session in the order fixed at the start (AC-S7).
- [x] Summary after the last card with both counts and "Study again" / "Back to deck" (AC-S8).
- [x] Reloading the study page starts a new session from the stored boxes (AC-S9).
- [x] Empty deck: Study disabled with "Add a card first" (AC-S10).
- [x] Deck page shows a count per box, 1 to 5 (AC-S11).
- [x] The server action never trusts a box number from the client; it loads the card and applies the Leitner rule.
- [x] Tests at the Leitner seam: box 2 correct gives 3, box 5 correct stays 5, box 4 wrong gives 1, boxes 3/1/2 give the box-1 card first, same-box tie by created_at then id.
- [x] Tests at the session reducer seam: grading hidden before reveal, answer advances to the next card, session ends after the last card with correct counts.

## Comments

- Seams: Leitner module (`applyAnswer`, `orderForStudy`) and session reducer (`reduceSession`).
- A card you miss is in box 1 and is first in the next session; no re-queueing within a session (grilling Q2).
- 2026-12-21: built on branch `ticket-3`. Tests first: `leitner.test.ts` (12 tests) and
  `session.test.ts` (7 tests) were red (modules missing), then `leitner.ts` and `session.ts` made
  them green. The study screen is a client component that owns the session state; every answer
  calls `answerCardAction`, which loads the card, applies `applyAnswer` to the stored box and saves
  the result, so the client never sends a box number. Verified in a real browser with Playwright
  against the dev server: order 1, 2, 3; front only before Reveal; both buttons after Reveal;
  summary counts; Study again starts with the missed card; reload starts from the stored boxes;
  empty deck shows the disabled "Add a card first"; per-box counts update after a session.
- `npm test` now runs 42 tests across validation, Leitner, session and format helpers.
- Review of this ticket (fresh-context reviewer, 2026-12-21) asked for changes; fixed on the
  `ticket-4` branch right after the UI pass: grading buttons stay disabled for the length of the
  flip so a double tap on Reveal cannot grade the card; a thrown (not returned) failure from the
  answer action now shows the inline message instead of unmounting the screen; focus moves to
  Got it after Reveal and back to Reveal for the next card; long unbroken words wrap instead of
  overflowing at 360 px; `applyAnswer` rejects anything but "correct" or "wrong" (test added);
  same-millisecond cards order by their microseconds (test added); page revalidation is best
  effort so a saved write is never reported as failed; the uuid check lives in one helper
  (`src/lib/ids.ts`, tests added). Accepted as is, with reasons: a card that disappears mid
  session cannot happen today because the app has no delete; two tabs grading the same card at
  once is a single-learner app edge case the PRD does not cover.
