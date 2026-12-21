// Data access for decks. Server-only (imports the server Supabase client).
// Callers validate input first; this module only talks to the database.

import { embeddedCount } from "@/lib/format";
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
    .order("created_at", { ascending: false })
    .order("id", { ascending: true });
  if (error) throw new Error(`Could not load decks: ${error.message}`);

  return ((data ?? []) as DeckRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
    cardCount: embeddedCount(row.cards),
  }));
}

export type Deck = { id: string; name: string; createdAt: string };

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** One deck by id, or null when the id is not a uuid or no deck has it. */
export async function getDeck(id: string): Promise<Deck | null> {
  if (!UUID_PATTERN.test(id)) return null;
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  if (!data) return null;
  return { id: data.id, name: data.name, createdAt: data.created_at };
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
