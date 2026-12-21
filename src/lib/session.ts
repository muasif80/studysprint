// A study session is one pass over a fixed order of card ids (docs/PRD.md, Leitner Rules 5 and 6).
// Pure reducer: the UI replays what it returns, and the tests drive it directly.

import type { Answer } from "@/lib/leitner";

export type SessionState = {
  order: readonly string[];
  index: number;
  revealed: boolean;
  correct: number;
  wrong: number;
  finished: boolean;
};

export type SessionEvent =
  | { type: "reveal" }
  | { type: "answer"; answer: Answer }
  | { type: "restart"; order: readonly string[] };

export function startSession(order: readonly string[]): SessionState {
  return {
    order: [...order],
    index: 0,
    revealed: false,
    correct: 0,
    wrong: 0,
    finished: order.length === 0,
  };
}

export function currentCardId(state: SessionState): string | null {
  if (state.finished) return null;
  return state.order[state.index] ?? null;
}

export function reduceSession(state: SessionState, event: SessionEvent): SessionState {
  if (event.type === "restart") return startSession(event.order);
  if (state.finished) return state;

  if (event.type === "reveal") {
    return state.revealed ? state : { ...state, revealed: true };
  }

  // An answer only counts once the back has been revealed.
  if (!state.revealed) return state;
  const index = state.index + 1;
  return {
    ...state,
    index,
    revealed: false,
    correct: state.correct + (event.answer === "correct" ? 1 : 0),
    wrong: state.wrong + (event.answer === "wrong" ? 1 : 0),
    finished: index >= state.order.length,
  };
}
