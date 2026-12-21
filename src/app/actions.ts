"use server";

// Server actions: the only place the app writes to the database.
// Each action validates first (docs/PRD.md messages), then calls the data layer.

import { revalidatePath } from "next/cache";
import { createCard } from "@/lib/cards";
import { createDeck, getDeck } from "@/lib/decks";
import { validateCard, validateDeckName, type CardErrors } from "@/lib/validation";

export type DeckFormState = {
  error?: string;
  name?: string;
  createdId?: string;
};

export type CardFormState = {
  errors?: CardErrors;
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
  const deck = await getDeck(deckId);
  if (!deck) {
    return { errors: { front: "This deck no longer exists" }, values };
  }
  const card = await createCard(deck.id, result.front, result.back);
  revalidatePath(`/decks/${deck.id}`);
  revalidatePath("/");
  return { createdId: card.id };
}

export async function createDeckAction(
  _previous: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  const raw = formData.get("name");
  const result = validateDeckName(raw);
  if (!result.ok) {
    return { error: result.error, name: typeof raw === "string" ? raw : "" };
  }
  const { id } = await createDeck(result.name);
  revalidatePath("/");
  return { createdId: id };
}
