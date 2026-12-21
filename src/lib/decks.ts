// Data access for decks. Server-only (imports the server Supabase client).
// Callers validate input first; this module only talks to the database.

import { getSupabase } from "@/lib/supabase/server";

export type DeckSummary = {
  id: string;
  name: string;
  createdAt: string;
  cardCount: number;
};

type DeckRow = {
  id: string;
  name: string;
  created_at: string;
  cards: { count: number }[];
};

export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);

  return ((data ?? []) as DeckRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
    cardCount: row.cards?.[0]?.count ?? 0,
  }));
}

export async function createDeck(name: string): Promise<{ id: string }> {
  const { data, error } = await getSupabase()
    .from("decks")
    .insert({ name })
    .select("id")
    .single();
  if (error) throw new Error(`Could not create deck: ${error.message}`);
  return { id: data.id };
}
