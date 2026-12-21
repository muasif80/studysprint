import Link from "next/link";
import type { RefObject } from "react";
import type { SessionState } from "@/lib/session";

type Props = {
  state: SessionState;
  deckId: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onStudyAgain: () => void;
};

/** End of a study session: both counts, Study again, Back to deck. The heading takes focus. */
export function StudySummary({ state, deckId, headingRef, onStudyAgain }: Props) {
  return (
    <section
      aria-labelledby="summary-heading"
      className="flex flex-col gap-5 rounded-lg border border-line bg-card p-6"
    >
      <h2
        id="summary-heading"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-2xl text-ink focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-4"
      >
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
