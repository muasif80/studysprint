# 04: Polished UI with the frontend-design skill

**What to build:** The same three screens, made pleasant to use. Visual direction: a calm study
app. Warm off-white background, one strong accent colour, readable type, generous spacing. Study
mode centres one big card that flips to show the answer, with clear Got it and Missed it buttons
that are easy to hit with a thumb. The deck list and deck page use simple cards and clear empty
states ("No decks yet", "No cards yet"). Everything works in one column on a 360 px phone, tap
targets are at least 44 px, focus states are visible, and colour contrast meets WCAG AA. No logic
changes: the tests from tickets 1 to 3 pass unchanged.

**Blocked by:** 03 (Study mode with Leitner boxes).

**Status:** done

- [x] Warm off-white page background and a single accent colour used for primary actions and the current box badge.
- [x] Study card is centred, large, and flips (or otherwise clearly transitions) from front to back on Reveal.
- [x] Got it and Missed it are visually distinct, at least 44 px tall, and reachable with one thumb on a phone.
- [x] Deck list and deck page have clear empty states and consistent spacing.
- [x] Layout is a single column at 360 px wide with no horizontal scrolling; also looks right at 1280 px.
- [x] Visible keyboard focus on every interactive element; text contrast at least 4.5:1.
- [x] `npm test`, `npm run lint` and `npm run build` all pass; no test was changed.

## Comments

- Plan first and list the components before writing markup, as the brief asks.
- 2026-12-21: design plan before code (frontend-design skill). Subject: paper index cards and a
  pen. Tokens: paper #f4f0e8, card #fffdf9, ink #23201b, muted #675f56, line #ddd4c4, pen blue
  #1f3fae as the one accent, and the red top rule of an index card (#b3301d) only on the
  flashcard and the Missed it button. Fraunces (serif) for card faces and titles, Geist for the
  rest. The plan was checked against the usual generated-page defaults: the cream plus
  terracotta pair was dropped for pen blue, all-caps labels removed, lists are ruled rows rather
  than a card per item, and the only motion is the flip that answers the Reveal tap (none under
  prefers-reduced-motion).
- Components touched: layout (fonts), home, deck page, study page, NewDeckForm, AddCardForm,
  DeckList, CardList, BoxCounts, StudySession (Flashcard and Summary split out), not-found,
  error. Shared classes (btn, field, link, row-link, box-badge, index-card, flip) live in
  globals.css so each component stays short. No logic or test changed.
- Verified with Playwright at 360 x 740 and 1280 x 800: no horizontal scroll on any screen,
  Study, Reveal, Got it and Missed it are 56 px tall, the back face is absent from the DOM until
  Reveal, focus moves to Got it after Reveal, and the first tab stop shows a focus ring. Contrast
  measured for every text and background pair: lowest is 5.5:1 (muted on paper, rule on paper).
