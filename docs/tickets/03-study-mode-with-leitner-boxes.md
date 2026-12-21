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

**Status:** ready-for-agent

- [ ] Cards in boxes 3, 1, 2 are shown in the order 1, 2, 3 (AC-S1); same-box cards oldest first (AC-S2).
- [ ] Front only until Reveal; after Reveal the back and both grading buttons appear; buttons absent before Reveal (AC-S3).
- [ ] Got it on box 2 stores box 3; Got it on box 5 stays 5; Missed it on box 4 stores 1 (AC-S4, AC-S5, AC-S6).
- [ ] Each card shown exactly once per session in the order fixed at the start (AC-S7).
- [ ] Summary after the last card with both counts and "Study again" / "Back to deck" (AC-S8).
- [ ] Reloading the study page starts a new session from the stored boxes (AC-S9).
- [ ] Empty deck: Study disabled with "Add a card first" (AC-S10).
- [ ] Deck page shows a count per box, 1 to 5 (AC-S11).
- [ ] The server action never trusts a box number from the client; it loads the card and applies the Leitner rule.
- [ ] Tests at the Leitner seam: box 2 correct gives 3, box 5 correct stays 5, box 4 wrong gives 1, boxes 3/1/2 give the box-1 card first, same-box tie by created_at then id.
- [ ] Tests at the session reducer seam: grading hidden before reveal, answer advances to the next card, session ends after the last card with correct counts.

## Comments

- Seams: Leitner module (`applyAnswer`, `orderForStudy`) and session reducer (`reduceSession`).
- A card you miss is in box 1 and is first in the next session; no re-queueing within a session (grilling Q2).
