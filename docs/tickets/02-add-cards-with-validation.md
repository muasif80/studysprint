# 02: Add cards to a deck, with validation

**What to build:** Clicking a deck in the list opens its page. The page shows the deck name, the
list of its cards (front, back and box) and an Add card form with a Front and a Back field.
Submitting a valid card saves it in box 1, shows it in the list and bumps the deck's card count on
the home page. Invalid input shows the exact PRD message under the offending field, both fields at
once when both are wrong, and saves nothing.

**Blocked by:** 01 (App skeleton, create a deck, list decks).

**Status:** ready-for-agent

- [ ] Deck page shows the deck name and every card with front, back and box, oldest first.
- [ ] Submitting front "hola" and back "hello" shows the card in box 1 and the home page shows "1 card" (AC-C1).
- [ ] Empty front shows "Front is required"; empty back shows "Back is required" (AC-C2, AC-C3).
- [ ] 201-character back shows "Back must be 200 characters or fewer"; same rule for front; exactly 200 is accepted (AC-C4).
- [ ] Fronts and backs are trimmed; whitespace-only counts as empty (AC-C5).
- [ ] Both messages show at once when both fields are invalid (AC-C6).
- [ ] Validation runs in the server action before any write, using the shared validation module.
- [ ] Tests at the validation seam cover: empty front, empty back, whitespace-only front, 201-character back, exactly 200 accepted, both invalid at once.
- [ ] Unknown deck id shows the Next.js not-found page.

## Comments

- Seam: validation module (`validateCard`). Form wiring checked by hand in dev.
