type FlashcardProps = { front: string; back: string; box: number; revealed: boolean };

const face = "flip-face index-card flex min-h-72 flex-col";
const text = "font-display px-5 pb-6 text-2xl leading-10 text-ink sm:text-3xl";

/** One ruled index card that flips on Reveal. The back face only renders its text once revealed. */
export function Flashcard({ front, back, box, revealed }: FlashcardProps) {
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
                <p className="font-display px-5 text-lg leading-10 text-muted">{front}</p>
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
