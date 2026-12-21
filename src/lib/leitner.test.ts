import { describe, expect, it } from "vitest";
import { applyAnswer, countByBox, MAX_BOX, nextCard, orderForStudy } from "@/lib/leitner";

const card = (id: string, box: number, createdAt: string) => ({ id, box, createdAt });

describe("applyAnswer", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(applyAnswer(2, "correct")).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(applyAnswer(5, "correct")).toBe(5);
  });

  it("sends a card in box 4 answered wrong back to box 1", () => {
    expect(applyAnswer(4, "wrong")).toBe(1);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(applyAnswer(1, "wrong")).toBe(1);
  });

  it("moves a new card (box 1) answered correctly to box 2", () => {
    expect(applyAnswer(1, "correct")).toBe(2);
  });

  it("rejects a box outside 1 to 5", () => {
    expect(() => applyAnswer(0, "correct")).toThrow(RangeError);
    expect(() => applyAnswer(MAX_BOX + 1, "wrong")).toThrow(RangeError);
  });

  it("rejects an answer that is neither correct nor wrong instead of promoting", () => {
    expect(() => applyAnswer(2, "maybe" as unknown as "correct")).toThrow(RangeError);
  });
});

describe("orderForStudy and nextCard", () => {
  it("given cards in boxes 3, 1, 2 the next card is the box-1 card", () => {
    const cards = [
      card("c3", 3, "2026-01-01T00:00:00Z"),
      card("c1", 1, "2026-01-02T00:00:00Z"),
      card("c2", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(nextCard(cards)?.id).toBe("c1");
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["c1", "c2", "c3"]);
  });

  it("orders cards in the same box oldest first", () => {
    const cards = [
      card("newer", 1, "2026-01-05T00:00:00Z"),
      card("older", 1, "2026-01-01T00:00:00Z"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("orders cards created in the same millisecond by their microseconds, not by id", () => {
    const cards = [
      card("a", 1, "2026-01-01T00:00:00.000200+00:00"),
      card("b", 1, "2026-01-01T00:00:00.000100+00:00"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["b", "a"]);
  });

  it("breaks a full tie by id so the order is total", () => {
    const cards = [card("b", 2, "2026-01-01T00:00:00Z"), card("a", 2, "2026-01-01T00:00:00Z")];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["a", "b"]);
  });

  it("does not mutate the input array", () => {
    const cards = [card("x", 2, "2026-01-01T00:00:00Z"), card("y", 1, "2026-01-01T00:00:00Z")];
    orderForStudy(cards);
    expect(cards.map((c) => c.id)).toEqual(["x", "y"]);
  });

  it("returns null when the deck has no cards", () => {
    expect(nextCard([])).toBeNull();
  });
});

describe("countByBox", () => {
  it("counts cards per box with zeros for empty boxes", () => {
    const cards = [
      card("a", 1, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-01T00:00:00Z"),
      card("c", 3, "2026-01-01T00:00:00Z"),
      card("d", 5, "2026-01-01T00:00:00Z"),
    ];
    expect(countByBox(cards)).toEqual({ 1: 2, 2: 0, 3: 1, 4: 0, 5: 1 });
  });
});
