import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  revalidatePath: vi.fn(),
  getCard: vi.fn(),
  updateCardBox: vi.fn(),
}));

vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));
vi.mock("@/lib/cards", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/cards")>()),
  getCard: mocks.getCard,
  updateCardBox: mocks.updateCardBox,
}));

import { answerCardAction } from "@/app/actions";
import { CardChangedError } from "@/lib/cards";

const card = { id: "c1", deckId: "d1", front: "f", back: "b", box: 2, createdAt: "2026-01-01T00:00:00Z" };
const SAVE_FAILED = "Could not save right now. Please try again in a moment.";

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  mocks.revalidatePath.mockReset();
});

describe("answerCardAction", () => {
  it("computes the new box on the server from the stored box, never from the client", async () => {
    mocks.getCard.mockResolvedValue(card);
    mocks.updateCardBox.mockResolvedValue(undefined);
    await expect(answerCardAction("c1", "correct")).resolves.toEqual({ ok: true, box: 3 });
    expect(mocks.updateCardBox).toHaveBeenCalledWith("c1", 3, 2);
  });

  it("rejects an answer that is not correct or wrong without touching the database", async () => {
    await expect(answerCardAction("c1", "maybe")).resolves.toEqual({
      ok: false,
      error: "Answer must be correct or wrong",
    });
    expect(mocks.getCard).not.toHaveBeenCalled();
  });

  it("still reports success when revalidation throws after the write", async () => {
    mocks.getCard.mockResolvedValue(card);
    mocks.updateCardBox.mockResolvedValue(undefined);
    mocks.revalidatePath.mockImplementation(() => {
      throw new Error("cache down");
    });
    await expect(answerCardAction("c1", "wrong")).resolves.toEqual({ ok: true, box: 1 });
  });

  it("returns a message instead of throwing when the write fails", async () => {
    mocks.getCard.mockResolvedValue(card);
    mocks.updateCardBox.mockRejectedValue(new Error("db down"));
    await expect(answerCardAction("c1", "correct")).resolves.toEqual({ ok: false, error: SAVE_FAILED });
  });

  it("reports a conflict when the card changed in another tab since it was read", async () => {
    mocks.getCard.mockResolvedValue(card);
    mocks.updateCardBox.mockRejectedValue(new CardChangedError("c1"));
    await expect(answerCardAction("c1", "correct")).resolves.toEqual({
      ok: false,
      error: "This card changed in another tab. Reload the page to continue.",
    });
  });

  it("says so when the card no longer exists", async () => {
    mocks.getCard.mockResolvedValue(null);
    await expect(answerCardAction("c1", "correct")).resolves.toEqual({
      ok: false,
      error: "This card no longer exists.",
    });
    expect(mocks.updateCardBox).not.toHaveBeenCalled();
  });
});
