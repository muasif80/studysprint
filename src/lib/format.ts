// Small pure helpers shared by server and client components.

export function cardCountLabel(count: number): string {
  return count === 1 ? "1 card" : `${count} cards`;
}

/** Supabase returns an embedded aggregate as `cards: [{ count: n }]`; read it safely. */
export function embeddedCount(embedded: { count: number }[] | null | undefined): number {
  return embedded?.[0]?.count ?? 0;
}
