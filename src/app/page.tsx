import { Suspense } from "react";
import { DeckList } from "@/components/deck-list";
import { NewDeckForm } from "@/components/new-deck-form";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-10 px-4 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-ink">StudySprint</h1>
        <p className="text-muted">Decks of flashcards, studied with Leitner boxes.</p>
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
        <Suspense fallback={<p className="text-muted">Loading decks...</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
