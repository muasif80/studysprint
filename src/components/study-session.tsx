"use client";

import Link from "next/link";
import { useReducer, useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import { orderForStudy, type Answer } from "@/lib/leitner";
import { currentCardId, reduceSession, startSession } from "@/lib/session";

export type StudyCardView = {
  id: string;
  front: string;
  back: string;
  box: number;
  createdAt: string;
};

type Props = { deckId: string; deckName: string; cards: StudyCardView[] };

const primaryBtn =
  "min-h-12 rounded-lg bg-accent px-5 text-base font-semibold text-white hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-accent/40 disabled:opacity-60";
const secondaryBtn =
  "min-h-12 rounded-lg border border-line bg-card px-5 text-base font-semibold text-ink hover:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 disabled:opacity-60";

export function StudySession({ deckId, deckName, cards }: Props) {
  // Cards arrive already in study order (box, then oldest first). Boxes update as we answer.
  const [boxes, setBoxes] = useState<Record<string, number>>(() =>
    Object.fromEntries(cards.map((c) => [c.id, c.box])),
  );
  const [state, dispatch] = useReducer(reduceSession, cards.map((c) => c.id), startSession);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const currentId = currentCardId(state);
  const current = currentId ? cards.find((c) => c.id === currentId) : undefined;

  function answer(value: Answer) {
    if (!current || pending) return;
    const cardId = current.id;
    startTransition(async () => {
      const result = await answerCardAction(cardId, value);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setError(null);
      setBoxes((prev) => ({ ...prev, [cardId]: result.box }));
      dispatch({ type: "answer", answer: value });
    });
  }

  function studyAgain() {
    const reordered = orderForStudy(cards.map((c) => ({ ...c, box: boxes[c.id] ?? c.box })));
    dispatch({ type: "restart", order: reordered.map((c) => c.id) });
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10">
      <header className="flex flex-col gap-2">
        <Link href={`/decks/${deckId}`} className="text-sm font-medium text-accent-dark hover:underline">
          Back to deck
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-ink">Studying {deckName}</h1>
        {!state.finished ? (
          <p className="text-muted" aria-live="polite">
            Card {state.index + 1} of {state.order.length}
          </p>
        ) : null}
      </header>

      {state.finished ? (
        <section aria-labelledby="summary-heading" className="flex flex-col gap-5 rounded-2xl border border-line bg-card p-6">
          <h2 id="summary-heading" className="text-xl font-semibold text-ink">
            Session complete
          </h2>
          <dl className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-paper p-4">
              <dt className="text-sm text-muted">Got it</dt>
              <dd className="text-3xl font-bold text-ink">{state.correct}</dd>
            </div>
            <div className="rounded-xl bg-paper p-4">
              <dt className="text-sm text-muted">Missed it</dt>
              <dd className="text-3xl font-bold text-ink">{state.wrong}</dd>
            </div>
          </dl>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={studyAgain} className={primaryBtn}>
              Study again
            </button>
            <Link href={`/decks/${deckId}`} className={`${secondaryBtn} inline-flex items-center justify-center`}>
              Back to deck
            </Link>
          </div>
        </section>
      ) : current ? (
        <section aria-label="Current card" className="flex flex-col gap-5">
          <div className="flex min-h-64 flex-col gap-4 rounded-2xl border border-line bg-card p-6 shadow-sm">
            <span className="self-start rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent-dark">
              Box {boxes[current.id] ?? current.box}
            </span>
            <p className="text-2xl font-semibold leading-snug text-ink" data-testid="card-front">
              {current.front}
            </p>
            {state.revealed ? (
              <>
                <hr className="border-line" />
                <p className="text-xl leading-snug text-ink" data-testid="card-back">
                  {current.back}
                </p>
              </>
            ) : null}
          </div>

          {state.revealed ? (
            <div className="grid grid-cols-2 gap-3">
              <button type="button" disabled={pending} onClick={() => answer("wrong")} className={secondaryBtn}>
                Missed it
              </button>
              <button type="button" disabled={pending} onClick={() => answer("correct")} className={primaryBtn}>
                Got it
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => dispatch({ type: "reveal" })} className={primaryBtn}>
              Reveal answer
            </button>
          )}
          {error ? (
            <p role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          ) : null}
        </section>
      ) : null}
    </main>
  );
}
