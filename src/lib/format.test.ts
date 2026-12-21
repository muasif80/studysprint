import { describe, expect, it } from "vitest";
import { cardCountLabel, embeddedCount } from "@/lib/format";

describe("cardCountLabel", () => {
  it("uses the plural for zero", () => {
    expect(cardCountLabel(0)).toBe("0 cards");
  });

  it("uses the singular for one", () => {
    expect(cardCountLabel(1)).toBe("1 card");
  });

  it("uses the plural for many", () => {
    expect(cardCountLabel(2)).toBe("2 cards");
  });
});

describe("embeddedCount", () => {
  it("reads the count from a Supabase embedded aggregate", () => {
    expect(embeddedCount([{ count: 3 }])).toBe(3);
  });

  it("is zero when the aggregate is missing or empty", () => {
    expect(embeddedCount(undefined)).toBe(0);
    expect(embeddedCount(null)).toBe(0);
    expect(embeddedCount([])).toBe(0);
  });
});
