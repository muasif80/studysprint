# 02: Add cards to a deck, with validation

**What to build:** Clicking a deck in the list opens its page. The page shows the deck name, the
list of its cards (front, back and box) and an Add card form with a Front and a Back field.
Submitting a valid card saves it in box 1, shows it in the list and bumps the deck's card count on
the home page. Invalid input shows the exact PRD message under the offending field, both fields at
once when both are wrong, and saves nothing.

**Blocked by:** 01 (App skeleton, create a deck, list decks).

**Status:** done

- [x] Deck page shows the deck name and every card with front, back and box, oldest first.
- [x] Submitting front "hola" and back "hello" shows the card in box 1 and the home page shows "1 card" (AC-C1).
- [x] Empty front shows "Front is required"; empty back shows "Back is required" (AC-C2, AC-C3).
- [x] 201-character back shows "Back must be 200 characters or fewer"; same rule for front; exactly 200 is accepted (AC-C4).
- [x] Fronts and backs are trimmed; whitespace-only counts as empty (AC-C5).
- [x] Both messages show at once when both fields are invalid (AC-C6).
- [x] Validation runs in the server action before any write, using the shared validation module.
- [x] Tests at the validation seam cover: empty front, empty back, whitespace-only front, 201-character back, exactly 200 accepted, both invalid at once (9 tests).
- [x] Unknown deck id shows the not-found page (also for ids that are not uuids).

## Comments

- Seam: validation module (`validateCard`). Form wiring checked by hand in dev.
- 2026-12-21: built on branch `ticket-2`. Tests first (9 red: `validateCard is not a function`), then
  green with 16 tests total. Lint and `next build` pass. Playwright against the dev server: both
  messages at once, the 201-character message, the front keeps its value after an error, the card
  lands in box 1, inputs clear, the home page shows "1 card", unknown and malformed ids show the
  not-found page.
- Note: with Cache Components the static shell streams first, so the not-found page for an unknown
  deck arrives with HTTP 200 rather than 404. The UI is right; the status code is a known trade-off
  of partial prerendering and is left as is for the MVP.
