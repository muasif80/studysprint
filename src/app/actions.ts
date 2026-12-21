"use server";

// Server actions: the only place the app writes to the database.
// Each action validates first (docs/PRD.md messages), then calls the data layer.

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/validation";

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
  const result = validateDeckName(raw);
  if (!result.ok) {
    return { error: result.error, name: typeof raw === "string" ? raw : "" };
  }
  const { id } = await createDeck(result.name);
  revalidatePath("/");
  return { createdId: id };
}
