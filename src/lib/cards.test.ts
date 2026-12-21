import { beforeEach, describe, expect, it, vi } from "vitest";

// A tiny stand-in for the Supabase query builder: every step returns the chain,
// and select() resolves with whatever rows the test put in.
const stub = vi.hoisted(() => {
  const state = { rows: [] as { id: string }[], error: null as { message: string } | null };
  const chain = {
    update: vi.fn(() => chain),
    eq: vi.fn(() => chain),
    select: vi.fn(async () => ({ data: state.rows, error: state.error })),
  };
  return { state, chain, from: vi.fn(() => chain) };
});

vi.mock("@/lib/supabase/server", () => ({ getSupabase: () => ({ from: stub.from }) }));

import { CardChangedError, updateCardBox } from "@/lib/cards";

beforeEach(() => {
  vi.clearAllMocks();
  stub.state.rows = [];
  stub.state.error = null;
});

describe("updateCardBox", () => {
  it("writes the new box only where the card still has the box that was read", async () => {
    stub.state.rows = [{ id: "c1" }];
    await expect(updateCardBox("c1", 3, 2)).resolves.toBeUndefined();
    expect(stub.from).toHaveBeenCalledWith("cards");
    expect(stub.chain.update).toHaveBeenCalledWith({ box: 3 });
    expect(stub.chain.eq).toHaveBeenCalledWith("id", "c1");
    expect(stub.chain.eq).toHaveBeenCalledWith("box", 2);
  });

  it("throws CardChangedError when no row matched, so a stale read never overwrites", async () => {
    stub.state.rows = [];
    await expect(updateCardBox("c1", 3, 2)).rejects.toBeInstanceOf(CardChangedError);
  });

  it("surfaces a database error as a plain Error, not as a conflict", async () => {
    stub.state.error = { message: "connection reset" };
    const failure = updateCardBox("c1", 3, 2);
    await expect(failure).rejects.toThrow("connection reset");
    await expect(failure).rejects.not.toBeInstanceOf(CardChangedError);
  });
});
