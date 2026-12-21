import Link from "next/link";
import { notFound } from "next/navigation";
import { StudySession } from "@/components/study-session";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { orderForStudy } from "@/lib/leitner";

export default async function StudyPage({ params }: PageProps<"/decks/[deckId]/study">) {
  const { deckId } = await params;
  const deck = await getDeck(deckId);
  if (!deck) notFound();

  const cards = await listCards(deck.id);
  if (cards.length === 0) {
    return (
      <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-ink">Add a card first</h1>
        <p className="text-muted">This deck has no cards yet, so there is nothing to study.</p>
        <Link href={`/decks/${deck.id}`} className="font-medium text-accent-dark hover:underline">
          Back to deck
        </Link>
      </main>
    );
  }

  const ordered = orderForStudy(cards).map((c) => ({
    id: c.id,
    front: c.front,
    back: c.back,
    box: c.box,
    createdAt: c.createdAt,
  }));

  return <StudySession deckId={deck.id} deckName={deck.name} cards={ordered} />;
}
