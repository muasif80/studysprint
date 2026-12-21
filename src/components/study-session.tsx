"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import { orderForStudy, type Answer } from "@/lib/leitner";
import { currentCardId, reduceSession, startSession, type SessionState } from "@/lib/session";

export type StudyCardView = {
  id: string;
  front: string;
  back: string;
  box: number;
  createdAt: string;
};

type Props = { deckId: string; deckName: string; cards: StudyCardView[] };

const SAVE_FAILED = "Could not save right now. Please try again in a moment.";
// The grading buttons take the place of Reveal, so for the length of the flip they stay
// disabled: a double tap on Reveal must never grade the card.
const ARM_DELAY_MS = 450;

export function StudySession({ deckId, deckName, cards }: Props) {
  // Cards arrive already in study order (box, then oldest first). Boxes update as we answer.
  const [boxes, setBoxes] = useState<Record<string, number>>(() =>
    Object.fromEntries(cards.map((c) => [c.id, c.box])),
  );
  const [state, dispatch] = useReducer(reduceSession, cards.map((c) => c.id), startSession);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [arming, setArming] = useState(false);
  const armTimer = useRef<number | null>(null);
  const revealRef = useRef<HTMLButtonElement>(null);
  const gotItRef = useRef<HTMLButtonElement>(null);

  const currentId = currentCardId(state);
  const current = currentId ? cards.find((c) => c.id === currentId) : undefined;

  useEffect(() => () => window.clearTimeout(armTimer.current ?? undefined), []);

  // Keep keyboard focus on the next thing to press: the grading pair after Reveal, Reveal after grading.
  useEffect(() => {
    if (state.finished || arming) return;
    (state.revealed ? gotItRef : revealRef).current?.focus({ preventScroll: true });
  }, [state.revealed, state.index, state.finished, arming]);

  function reveal() {
    dispatch({ type: "reveal" });
    setArming(true);
    armTimer.current = window.setTimeout(() => setArming(false), ARM_DELAY_MS);
  }

  function answer(value: Answer) {
    if (!current || pending || arming) return;
    const cardId = current.id;
    startTransition(async () => {
      let result: Awaited<ReturnType<typeof answerCardAction>>;
      try {
        result = await answerCardAction(cardId, value);
      } catch (cause) {
        console.error("answerCardAction threw", cause);
        setError(SAVE_FAILED);
        return;
      }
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
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-5 py-8 sm:py-12">
      <header className="flex flex-col gap-2">
        <Link href={`/decks/${deckId}`} className="link self-start text-sm">
          Back to deck
        </Link>
        <h1 className="font-display text-2xl text-ink sm:text-3xl">Studying {deckName}</h1>
        {!state.finished ? (
          <p className="text-muted" aria-live="polite">
            Card {state.index + 1} of {state.order.length}
          </p>
        ) : null}
      </header>

      {state.finished ? (
        <Summary state={state} deckId={deckId} onStudyAgain={studyAgain} />
      ) : current ? (
        <section aria-label="Current card" className="flex flex-col gap-6">
          <Flashcard
            front={current.front}
            back={current.back}
            box={boxes[current.id] ?? current.box}
            revealed={state.revealed}
          />
          {state.revealed ? (
            <div className="grid grid-cols-2 gap-3">
              <button type="button" disabled={pending || arming} onClick={() => answer("wrong")} className="btn btn-missed btn-lg">
                Missed it
              </button>
              <button ref={gotItRef} type="button" disabled={pending || arming} onClick={() => answer("correct")} className="btn btn-primary btn-lg">
                Got it
              </button>
            </div>
          ) : (
            <button ref={revealRef} type="button" onClick={reveal} className="btn btn-primary btn-lg w-full">
              Reveal answer
            </button>
          )}
          {error ? (
            <p role="alert" className="text-sm font-medium text-rule">
              {error}
            </p>
          ) : null}
        </section>
      ) : null}
    </main>
  );
}

type FlashcardProps = { front: string; back: string; box: number; revealed: boolean };

/** One ruled index card that flips on Reveal. The back face only renders its text once revealed. */
function Flashcard({ front, back, box, revealed }: FlashcardProps) {
  const face = "flip-face index-card flex min-h-72 flex-col";
  const text = "font-display px-5 pb-6 text-2xl leading-10 text-ink sm:text-3xl";
  return (
    <div className="deck-stack">
      <div className="flip-scene">
        <div className={`flip-card ${revealed ? "is-flipped" : ""}`}>
          <article className={face} aria-hidden={revealed}>
            <div className="flex h-11 items-center px-5">
              <span className="box-badge">Box {box}</span>
            </div>
            <p className={text} data-testid="card-front">
              {front}
            </p>
          </article>
          <article className={`${face} flip-back`} aria-hidden={!revealed}>
            <div className="flex h-11 items-center px-5">
              <span className="box-badge">Box {box}</span>
            </div>
            {revealed ? (
              <>
                <p className="px-5 leading-10 text-muted">{front}</p>
                <p className={text} data-testid="card-back">
                  {back}
                </p>
              </>
            ) : null}
          </article>
        </div>
      </div>
    </div>
  );
}

type SummaryProps = { state: SessionState; deckId: string; onStudyAgain: () => void };

function Summary({ state, deckId, onStudyAgain }: SummaryProps) {
  return (
    <section aria-labelledby="summary-heading" className="flex flex-col gap-5 rounded-lg border border-line bg-card p-6">
      <h2 id="summary-heading" className="font-display text-2xl text-ink">
        Session complete
      </h2>
      <dl className="grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <dt className="text-sm text-muted">Got it</dt>
          <dd className="text-4xl font-semibold text-accent">{state.correct}</dd>
        </div>
        <div className="flex flex-col">
          <dt className="text-sm text-muted">Missed it</dt>
          <dd className="text-4xl font-semibold text-rule">{state.wrong}</dd>
        </div>
      </dl>
      <p className="text-muted">Cards you missed are back in box 1 and come first next time.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onStudyAgain} className="btn btn-primary btn-lg">
          Study again
        </button>
        <Link href={`/decks/${deckId}`} className="btn btn-secondary btn-lg">
          Back to deck
        </Link>
      </div>
    </section>
  );
}
