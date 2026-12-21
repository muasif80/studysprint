// Small pure formatting helpers shared by server and client components.

export function cardCountLabel(count: number): string {
  return count === 1 ? "1 card" : `${count} cards`;
}
