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
  Study, Reveal, Got it and Missed it are 56 px tall, the back face's text is absent from the
  DOM until Reveal, focus moves to Got it after Reveal, and the first tab stop shows a focus
  ring. Contrast measured for every text and background pair: lowest is 5.5:1 (muted on paper,
  rule on paper).
- Review of this ticket (fresh-context reviewer, 2026-12-21) asked for changes, all fixed in the
  follow-up commit: zero counts in the box row had been set at 60 percent opacity (2.6:1) and now
  use the full muted colour (6.2:1); text links are 44 px tall tap targets; the double-tap guard
  after Reveal is 600 ms and the second click of a double click is ignored outright; the revealed
  answer is announced through a polite live region; focus lands on the summary heading when the
  session ends and on the error message when a save fails; the page no longer steals focus on
  first render; the grading pair keeps full opacity while it is briefly inert; inputs show an
  outline on focus; the answer action is covered by tests (server-side box, bad answer, write
  failure, revalidation failure, missing card, and a compare-and-set conflict when the same card
  is graded in another tab). Accepted as is: Fraunces is a second Google Fonts fetch at build
  time (one font, documented in layout.tsx); the red token also marks error text and the Missed
  it count, which is the conventional meaning of that colour.
- Third pass (same day): a repeated identical save failure now re-announces and refocuses the
  message (the error is stored as a new object each time); the compare-and-set write has its
  own tests with a stubbed query builder (`src/lib/cards.test.ts`); focus is only moved when
  nothing else holds it; the summary heading shows a focus outline; placeholders use the full
  muted colour (6.2:1). Deliberate and now recorded: focus calls scroll the target into view
  (WCAG 2.4.11), and the question on the back face is set in the display face like the front.
- Double-tap guard, final position after two reviewers pulled in opposite directions: both the
  600 ms disabled window and the `event.detail > 1` check stay. The window alone misses a slow
  OS double-click setting (up to about 900 ms on Windows); the detail check alone misses a
  second tap that the OS does not pair. The cost of keeping both is that a deliberate tap inside
  the OS double-click window is dropped and has to be repeated; a wrong grade cannot be undone,
  so that is the safer failure. The focus and both double-click paths were checked in a real
  browser with Playwright (the unit suite has no DOM library); the repeated-failure refocus
  rests on the React semantics of a new state object, not on a test.
