// Data access for cards. Server-only (imports the server Supabase client).
// Callers validate input first; this module only talks to the database.

import { getSupabase } from "@/lib/supabase/server";

export type Card = {
  id: string;
  deckId: string;
  front: string;
  back: string;
  box: number;
  createdAt: string;
};

type CardRow = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

function toCard(row: CardRow): Card {
  return {
    id: row.id,
    deckId: row.deck_id,
    front: row.front,
    back: row.back,
    box: row.box,
    createdAt: row.created_at,
  };
}

/** All cards in a deck, oldest first (the order they were added). */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return ((data ?? []) as CardRow[]).map(toCard);
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** One card by id, or null when the id is not a uuid or no card has it. */
export async function getCard(id: string): Promise<Card | null> {
  if (!UUID_PATTERN.test(id)) return null;
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load card: ${error.message}`);
  return data ? toCard(data as CardRow) : null;
}

/** Store a new box for a card. The caller computes the box with the Leitner rules. */
export async function updateCardBox(id: string, box: number): Promise<void> {
  const { error } = await getSupabase().from("cards").update({ box }).eq("id", id);
  if (error) throw new Error(`Could not update card: ${error.message}`);
}

/** Insert a card into box 1. Input must already be validated. */
export async function createCard(deckId: string, front: string, back: string): Promise<Card> {
  const { data, error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front, back })
    .select("id, deck_id, front, back, box, created_at")
    .single();
  if (error) throw new Error(`Could not create card: ${error.message}`);
  return toCard(data as CardRow);
}
