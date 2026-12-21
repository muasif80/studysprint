// Input validation for StudySprint. Pure functions: no I/O, no framework imports.
// Every server action calls these before writing anything (ADR 0001).
// Messages are exact strings from docs/PRD.md and are asserted by the tests.

export const DECK_NAME_MAX = 80;

export type DeckNameResult = { ok: true; name: string } | { ok: false; error: string };

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateDeckName(input: unknown): DeckNameResult {
  const name = asTrimmedString(input);
  if (name.length === 0) {
    return { ok: false, error: "Deck name is required" };
  }
  if (name.length > DECK_NAME_MAX) {
    return { ok: false, error: `Deck name must be ${DECK_NAME_MAX} characters or fewer` };
  }
  return { ok: true, name };
}
