import { Suspense } from "react";
import { DeckList } from "@/components/deck-list";
import { NewDeckForm } from "@/components/new-deck-form";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-10 px-5 py-8 sm:py-12">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl text-ink sm:text-5xl">StudySprint</h1>
        <p className="max-w-prose text-muted">
          Flashcards in five boxes. Get a card right and it moves up a box. Miss it and it goes
          back to box 1, so the cards you know least come up first.
        </p>
      </header>

      <section aria-labelledby="new-deck-heading" className="flex flex-col gap-4">
        <h2 id="new-deck-heading" className="text-xl font-semibold text-ink">
          New deck
        </h2>
        <NewDeckForm />
      </section>

      <section aria-labelledby="decks-heading" className="flex flex-col gap-4">
        <h2 id="decks-heading" className="text-xl font-semibold text-ink">
          Your decks
        </h2>
        <Suspense fallback={<p className="py-3 text-muted">Loading decks...</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
