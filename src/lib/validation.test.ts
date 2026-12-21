import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "@/lib/validation";

describe("validateCard", () => {
  it("accepts a valid card and trims both sides", () => {
    expect(validateCard({ front: " hola ", back: "hello " })).toEqual({
      ok: true,
      front: "hola",
      back: "hello",
    });
  });

  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ front: "", back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects an empty back with 'Back is required'", () => {
    expect(validateCard({ front: "hola", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("treats a whitespace-only front as empty", () => {
    expect(validateCard({ front: "   ", back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "hola", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "f".repeat(201), back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("accepts exactly 200 characters on both sides", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard({ front, back })).toEqual({ ok: true, front, back });
  });

  it("reports both errors at once when both sides are invalid", () => {
    expect(validateCard({ front: "", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("treats missing values as empty", () => {
    expect(validateCard({ front: null, back: undefined })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("counts characters like Postgres: 200 emoji are accepted, 201 are rejected", () => {
    const ok = "😀".repeat(200);
    expect(validateCard({ front: ok, back: "x" })).toEqual({ ok: true, front: ok, back: "x" });
    expect(validateCard({ front: "x", back: "😀".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });
});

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

  it("counts characters like Postgres: 80 emoji are accepted, 81 are rejected", () => {
    const name = "😀".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, name });
    expect(validateDeckName("😀".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });
});
