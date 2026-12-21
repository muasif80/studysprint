import Link from "next/link";
import { notFound } from "next/navigation";
import { createCardAction } from "@/app/actions";
import { AddCardForm } from "@/components/add-card-form";
import { BoxCounts } from "@/components/box-counts";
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
    <main className="mx-auto flex w-full max-w-xl flex-col gap-10 px-5 py-8 sm:py-12">
      <header className="flex flex-col gap-3">
        <Link href="/" className="link self-start text-sm">
          All decks
        </Link>
        <h1 className="font-display text-3xl text-ink sm:text-4xl">{deck.name}</h1>
        <p className="text-muted">{cardCountLabel(cards.length)}</p>
        {cards.length > 0 ? (
          <Link href={`/decks/${deck.id}/study`} className="btn btn-primary btn-lg mt-1 sm:self-start">
            Study
          </Link>
        ) : (
          <button type="button" disabled className="btn btn-primary btn-lg mt-1 sm:self-start">
            Add a card first
          </button>
        )}
      </header>

      <section aria-labelledby="boxes-heading" className="flex flex-col gap-3">
        <h2 id="boxes-heading" className="text-sm font-medium text-muted">
          Cards per box
        </h2>
        <BoxCounts cards={cards} />
      </section>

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
