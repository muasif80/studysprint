// The Leitner rules, exactly as written in docs/PRD.md ("Leitner Rules").
// Pure functions: safe to use on the server and in the browser.

export const MIN_BOX = 1;
export const MAX_BOX = 5;

export type Box = 1 | 2 | 3 | 4 | 5;
export type Answer = "correct" | "wrong";

/** The fields the ordering needs. Any card-like object with these works. */
export type StudyCard = { id: string; box: number; createdAt: string };

export type BoxCounts = Record<Box, number>;

export function isBox(value: unknown): value is Box {
  return Number.isInteger(value) && (value as number) >= MIN_BOX && (value as number) <= MAX_BOX;
}

export function isAnswer(value: unknown): value is Answer {
  return value === "correct" || value === "wrong";
}

/**
 * Rule 2 and 3: a correct answer promotes one box (never above 5),
 * a wrong answer demotes to box 1 whatever the current box.
 */
export function applyAnswer(box: number, answer: Answer): Box {
  if (!isBox(box)) {
    throw new RangeError(`Box must be an integer from ${MIN_BOX} to ${MAX_BOX}, got ${box}`);
  }
  if (answer === "wrong") return MIN_BOX;
  if (answer === "correct") return Math.min(box + 1, MAX_BOX) as Box;
  throw new RangeError(`Answer must be "correct" or "wrong", got ${String(answer)}`);
}

/**
 * Older first. Date.parse keeps milliseconds only, so equal (or unparseable) stamps fall back to
 * the ISO strings themselves, which still order correctly down to the microsecond.
 */
function compareCreated(a: string, b: string): number {
  const ta = Date.parse(a);
  const tb = Date.parse(b);
  const byTime = Number.isNaN(ta) || Number.isNaN(tb) ? 0 : ta - tb;
  if (byTime !== 0) return byTime;
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Rule 4: box ascending, then created_at ascending, then id. Does not mutate the input. */
export function orderForStudy<T extends StudyCard>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || compareCreated(a.createdAt, b.createdAt) || a.id.localeCompare(b.id),
  );
}

/** The first card in study order, or null for an empty deck. */
export function nextCard<T extends StudyCard>(cards: readonly T[]): T | null {
  return orderForStudy(cards)[0] ?? null;
}

/** How many cards sit in each box, with zeros for empty boxes. */
export function countByBox(cards: readonly StudyCard[]): BoxCounts {
  const counts: BoxCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const card of cards) {
    if (isBox(card.box)) counts[card.box] += 1;
  }
  return counts;
}
