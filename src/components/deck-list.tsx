import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";

export async function DeckList() {
  // Render at request time only: never during `next build`, which has no database credentials.
  await connection();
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
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-14 items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-4 hover:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          >
            <span className="text-lg font-semibold text-ink">{deck.name}</span>
            <span className="shrink-0 text-sm text-muted">{cardCountLabel(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
