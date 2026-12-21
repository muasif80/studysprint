"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState, useTransition } from "react";
import type { MouseEvent } from "react";
import { answerCardAction } from "@/app/actions";
import { Flashcard } from "@/components/flashcard";
import { StudySummary } from "@/components/study-summary";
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

const SAVE_FAILED = "Could not save right now. Please try again in a moment.";
// The grading buttons take the place of Reveal, so a double tap on Reveal must never grade the
// card. Two guards, because neither covers every platform alone: the pair stays disabled for
// 600 ms after Reveal, and the second click of a double click (event.detail > 1, which the OS
// may still report after 600 ms on a slow double-click setting) is ignored. The trade-off is
// that a deliberate second tap inside the OS double-click window is dropped and must be
// repeated; a wrong grade cannot be undone, a dropped tap can.
const ARM_DELAY_MS = 600;

export function StudySession({ deckId, deckName, cards }: Props) {
  // Cards arrive already in study order (box, then oldest first). Boxes update as we answer.
  const [boxes, setBoxes] = useState<Record<string, number>>(() =>
    Object.fromEntries(cards.map((c) => [c.id, c.box])),
  );
  const [state, dispatch] = useReducer(reduceSession, cards.map((c) => c.id), startSession);
  const [pending, startTransition] = useTransition();
  // An object, not a string: a repeated identical failure must still re-announce and refocus.
  const [error, setError] = useState<{ message: string } | null>(null);
  const [arming, setArming] = useState(false);
  const armTimer = useRef<number | null>(null);
  const interacted = useRef(false);
  const revealRef = useRef<HTMLButtonElement>(null);
  const gotItRef = useRef<HTMLButtonElement>(null);
  const summaryRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  const currentId = currentCardId(state);
  const current = currentId ? cards.find((c) => c.id === currentId) : undefined;

  useEffect(() => () => window.clearTimeout(armTimer.current ?? undefined), []);

  // After each step, put keyboard focus on the next thing to press (or on the summary).
  // Not on first render (the page should start at its heading), and not when the user has
  // already moved focus somewhere else while the button they pressed was unmounting.
  useEffect(() => {
    if (!interacted.current || arming) return;
    const active = document.activeElement;
    if (active && active !== document.body) return;
    if (state.finished) {
      summaryRef.current?.focus();
      return;
    }
    (state.revealed ? gotItRef : revealRef).current?.focus();
  }, [state.revealed, state.index, state.finished, arming]);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  function reveal() {
    interacted.current = true;
    dispatch({ type: "reveal" });
    setArming(true);
    armTimer.current = window.setTimeout(() => setArming(false), ARM_DELAY_MS);
  }

  function grade(event: MouseEvent<HTMLButtonElement>, value: Answer) {
    if (event.detail > 1 || !current || pending || arming) return;
    interacted.current = true;
    const cardId = current.id;
    startTransition(async () => {
      let result: Awaited<ReturnType<typeof answerCardAction>>;
      try {
        result = await answerCardAction(cardId, value);
      } catch (cause) {
        console.error("answerCardAction threw", cause);
        setError({ message: SAVE_FAILED });
        return;
      }
      if (!result.ok) {
        setError({ message: result.error });
        return;
      }
      setError(null);
      setBoxes((prev) => ({ ...prev, [cardId]: result.box }));
      dispatch({ type: "answer", answer: value });
    });
  }

  function studyAgain() {
    interacted.current = true;
    const reordered = orderForStudy(cards.map((c) => ({ ...c, box: boxes[c.id] ?? c.box })));
    dispatch({ type: "restart", order: reordered.map((c) => c.id) });
  }

  const gradeBtn = `btn btn-lg${arming ? " is-arming" : ""}`;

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
        <StudySummary state={state} deckId={deckId} headingRef={summaryRef} onStudyAgain={studyAgain} />
      ) : current ? (
        <section aria-label="Current card" className="flex flex-col gap-6">
          <Flashcard
            front={current.front}
            back={current.back}
            box={boxes[current.id] ?? current.box}
            revealed={state.revealed}
          />
          <p className="sr-only" aria-live="polite">
            {state.revealed ? `Answer: ${current.back}` : ""}
          </p>
          {state.revealed ? (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={pending || arming}
                onClick={(e) => grade(e, "wrong")}
                className={`${gradeBtn} btn-missed`}
              >
                Missed it
              </button>
              <button
                ref={gotItRef}
                type="button"
                disabled={pending || arming}
                onClick={(e) => grade(e, "correct")}
                className={`${gradeBtn} btn-primary`}
              >
                Got it
              </button>
            </div>
          ) : (
            <button ref={revealRef} type="button" onClick={reveal} className="btn btn-primary btn-lg w-full">
              Reveal answer
            </button>
          )}
          {error ? (
            <p ref={errorRef} tabIndex={-1} role="alert" className="text-sm font-medium text-rule">
              {error.message}
            </p>
          ) : null}
        </section>
      ) : null}
    </main>
  );
}
