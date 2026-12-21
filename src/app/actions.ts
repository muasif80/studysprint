"use server";

// Server actions: the only place the app writes to the database.
// Each action validates first (docs/PRD.md messages), then calls the data layer.
// Database failures are caught and returned as messages so the form keeps the typed values.

import { revalidatePath } from "next/cache";
import { CardChangedError, createCard, getCard, updateCardBox } from "@/lib/cards";
import { createDeck, getDeck } from "@/lib/decks";
import { applyAnswer, isAnswer } from "@/lib/leitner";
import { validateCard, validateDeckName, type CardErrors } from "@/lib/validation";

const SAVE_FAILED = "Could not save right now. Please try again in a moment.";

/** Refresh cached pages after a write. Best effort: a saved write is never reported as failed. */
function refresh(...paths: string[]) {
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch (cause) {
      console.error("revalidatePath failed", path, cause);
    }
  }
}

export type DeckFormState = {
  error?: string;
  name?: string;
  createdId?: string;
};

export async function createDeckAction(
  _previous: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";
  const result = validateDeckName(raw);
  if (!result.ok) {
    return { error: result.error, name };
  }
  let id: string;
  try {
    ({ id } = await createDeck(result.name));
  } catch (cause) {
    console.error("createDeckAction failed", cause);
    return { error: SAVE_FAILED, name };
  }
  refresh("/");
  return { createdId: id };
}

export type CardFormState = {
  errors?: CardErrors;
  formError?: string;
  values?: { front: string; back: string };
  createdId?: string;
};

/** Bound to a deck id by the deck page: createCardAction.bind(null, deckId). */
export async function createCardAction(
  deckId: string,
  _previous: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const rawFront = formData.get("front");
  const rawBack = formData.get("back");
  const values = {
    front: typeof rawFront === "string" ? rawFront : "",
    back: typeof rawBack === "string" ? rawBack : "",
  };
  const result = validateCard({ front: rawFront, back: rawBack });
  if (!result.ok) {
    return { errors: result.errors, values };
  }
  let createdId: string;
  try {
    const deck = await getDeck(deckId);
    if (!deck) {
      return { formError: "This deck no longer exists.", values };
    }
    ({ id: createdId } = await createCard(deck.id, result.front, result.back));
  } catch (cause) {
    console.error("createCardAction failed", cause);
    return { formError: SAVE_FAILED, values };
  }
  refresh(`/decks/${deckId}`, "/");
  return { createdId };
}

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

/**
 * Record one study answer. The client sends only the card id and "correct" or "wrong";
 * the new box is computed here from the stored box (PRD Leitner Rule 8).
 */
export async function answerCardAction(cardId: string, answer: string): Promise<AnswerResult> {
  if (!isAnswer(answer)) return { ok: false, error: "Answer must be correct or wrong" };
  let saved: { deckId: string; box: number };
  try {
    const card = await getCard(cardId);
    if (!card) return { ok: false, error: "This card no longer exists." };
    const box = applyAnswer(card.box, answer);
    await updateCardBox(card.id, box, card.box);
    saved = { deckId: card.deckId, box };
  } catch (cause) {
    if (cause instanceof CardChangedError) {
      return { ok: false, error: "This card changed in another tab. Reload the page to continue." };
    }
    console.error("answerCardAction failed", cause);
    return { ok: false, error: SAVE_FAILED };
  }
  refresh(`/decks/${saved.deckId}`, `/decks/${saved.deckId}/study`);
  return { ok: true, box: saved.box };
}
