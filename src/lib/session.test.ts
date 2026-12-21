import { describe, expect, it } from "vitest";
import { currentCardId, reduceSession, startSession } from "@/lib/session";

describe("study session reducer", () => {
  const ids = ["c1", "c2", "c3"];

  it("starts on the first card, not revealed, with zero counts", () => {
    const state = startSession(ids);
    expect(currentCardId(state)).toBe("c1");
    expect(state).toMatchObject({ index: 0, revealed: false, correct: 0, wrong: 0, finished: false });
  });

  it("ignores an answer before the card is revealed", () => {
    const state = startSession(ids);
    expect(reduceSession(state, { type: "answer", answer: "correct" })).toBe(state);
  });

  it("reveal then a correct answer advances to the next card and counts it", () => {
    let state = startSession(ids);
    state = reduceSession(state, { type: "reveal" });
    expect(state.revealed).toBe(true);
    state = reduceSession(state, { type: "answer", answer: "correct" });
    expect(currentCardId(state)).toBe("c2");
    expect(state).toMatchObject({ index: 1, revealed: false, correct: 1, wrong: 0, finished: false });
  });

  it("shows each card once and finishes after the last one with the right counts", () => {
    let state = startSession(ids);
    const answers = ["correct", "wrong", "correct"] as const;
    for (const answer of answers) {
      state = reduceSession(state, { type: "reveal" });
      state = reduceSession(state, { type: "answer", answer });
    }
    expect(state.finished).toBe(true);
    expect(currentCardId(state)).toBeNull();
    expect(state).toMatchObject({ correct: 2, wrong: 1, index: 3 });
  });

  it("ignores events after the session has finished", () => {
    let state = startSession(["only"]);
    state = reduceSession(state, { type: "reveal" });
    state = reduceSession(state, { type: "answer", answer: "wrong" });
    const finished = state;
    expect(reduceSession(finished, { type: "reveal" })).toBe(finished);
    expect(reduceSession(finished, { type: "answer", answer: "correct" })).toBe(finished);
  });

  it("restart begins a fresh pass over the given order", () => {
    let state = startSession(ids);
    state = reduceSession(state, { type: "reveal" });
    state = reduceSession(state, { type: "answer", answer: "wrong" });
    state = reduceSession(state, { type: "restart", order: ["c2", "c1", "c3"] });
    expect(currentCardId(state)).toBe("c2");
    expect(state).toMatchObject({ index: 0, revealed: false, correct: 0, wrong: 0, finished: false });
  });

  it("an empty deck starts finished", () => {
    expect(startSession([]).finished).toBe(true);
  });
});
