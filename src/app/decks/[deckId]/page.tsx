import Link from "next/link";
import { notFound } from "next/navigation";
import { createCardAction } from "@/app/actions";
import { AddCardForm } from "@/components/add-card-form";
import { CardList } from "@/components/card-list";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";

export default async function DeckPage({ params }: PageProps<"/decks/[deckId]">) {
  const { deckId } = await params;
  const deck = await getDeck(deckId);
  if (!deck) notFound();

  const cards = await listCards(deck.id);
  const addCard = createCardAction.bind(null, deck.id);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-10 px-4 py-10">
      <header className="flex flex-col gap-3">
        <Link href="/" className="text-sm font-medium text-accent-dark hover:underline">
          All decks
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-ink">{deck.name}</h1>
        <p className="text-muted">{cardCountLabel(cards.length)}</p>
      </header>

      <section aria-labelledby="add-card-heading" className="flex flex-col gap-4">
        <h2 id="add-card-heading" className="text-xl font-semibold text-ink">
          Add a card
        </h2>
        <AddCardForm action={addCard} />
      </section>

      <section aria-labelledby="cards-heading" className="flex flex-col gap-4">
        <h2 id="cards-heading" className="text-xl font-semibold text-ink">
          Cards
        </h2>
        <CardList cards={cards} />
      </section>
    </main>
  );
}
