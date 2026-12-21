// Input validation for StudySprint. Pure functions: no I/O, no framework imports.
// Every server action calls these before writing anything (ADR 0001).
// Messages are exact strings from docs/PRD.md and are asserted by the tests.

export const DECK_NAME_MAX = 80;
export const CARD_SIDE_MAX = 200;

export type DeckNameResult = { ok: true; name: string } | { ok: false; error: string };

export type CardErrors = { front?: string; back?: string };
export type CardResult =
  | { ok: true; front: string; back: string }
  | { ok: false; errors: CardErrors };

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function sideError(label: "Front" | "Back", value: string): string | undefined {
  if (value.length === 0) return `${label} is required`;
  if (value.length > CARD_SIDE_MAX) return `${label} must be ${CARD_SIDE_MAX} characters or fewer`;
  return undefined;
}

export function validateCard(input: { front?: unknown; back?: unknown }): CardResult {
  const front = asTrimmedString(input.front);
  const back = asTrimmedString(input.back);
  const errors: CardErrors = {};
  const frontError = sideError("Front", front);
  const backError = sideError("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (frontError || backError) return { ok: false, errors };
  return { ok: true, front, back };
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
