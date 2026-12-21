import { describe, expect, it } from "vitest";
import { validateDeckName } from "@/lib/validation";

describe("validateDeckName", () => {
  it("accepts a normal name", () => {
    expect(validateDeckName("Spanish verbs")).toEqual({ ok: true, name: "Spanish verbs" });
  });

  it("rejects an empty name with 'Deck name is required'", () => {
    expect(validateDeckName("")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("treats a whitespace-only name as empty", () => {
    expect(validateDeckName("   ")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("rejects an 81-character name", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });

  it("accepts a name of exactly 80 characters", () => {
    const name = "b".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, name });
  });

  it("trims surrounding whitespace before saving", () => {
    expect(validateDeckName("  Trimmed  ")).toEqual({ ok: true, name: "Trimmed" });
  });

  it("treats a missing value as empty", () => {
    expect(validateDeckName(null)).toEqual({ ok: false, error: "Deck name is required" });
  });
});
