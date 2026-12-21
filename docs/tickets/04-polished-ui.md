# 04: Polished UI with the frontend-design skill

**What to build:** The same three screens, made pleasant to use. Visual direction: a calm study
app. Warm off-white background, one strong accent colour, readable type, generous spacing. Study
mode centres one big card that flips to show the answer, with clear Got it and Missed it buttons
that are easy to hit with a thumb. The deck list and deck page use simple cards and clear empty
states ("No decks yet", "No cards yet"). Everything works in one column on a 360 px phone, tap
targets are at least 44 px, focus states are visible, and colour contrast meets WCAG AA. No logic
changes: the tests from tickets 1 to 3 pass unchanged.

**Blocked by:** 03 (Study mode with Leitner boxes).

**Status:** ready-for-agent

- [ ] Warm off-white page background and a single accent colour used for primary actions and the current box badge.
- [ ] Study card is centred, large, and flips (or otherwise clearly transitions) from front to back on Reveal.
- [ ] Got it and Missed it are visually distinct, at least 44 px tall, and reachable with one thumb on a phone.
- [ ] Deck list and deck page have clear empty states and consistent spacing.
- [ ] Layout is a single column at 360 px wide with no horizontal scrolling; also looks right at 1280 px.
- [ ] Visible keyboard focus on every interactive element; text contrast at least 4.5:1.
- [ ] `npm test`, `npm run lint` and `npm run build` all pass; no test was changed.

## Comments

- Plan first and list the components before writing markup, as the brief asks.
