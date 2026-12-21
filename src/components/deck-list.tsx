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
      <p className="index-card px-5 pb-6 pt-14 text-muted">
        No decks yet. Create your first one above.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`} className="row-link">
            <span className="font-display text-xl text-ink">{deck.name}</span>
            <span className="shrink-0 text-sm text-muted">{cardCountLabel(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
