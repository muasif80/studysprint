import { listDecks } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";

export async function DeckList() {
  const decks = await listDecks();

  if (decks.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-line bg-card/60 p-6 text-center text-muted">
        No decks yet. Create your first one above.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {decks.map((deck) => (
        <li
          key={deck.id}
          className="flex items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-4"
        >
          <span className="text-lg font-semibold text-ink">{deck.name}</span>
          <span className="shrink-0 text-sm text-muted">{cardCountLabel(deck.cardCount)}</span>
        </li>
      ))}
    </ul>
  );
}
