import type { Card } from "@/lib/cards";

export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-line bg-card/60 p-6 text-center text-muted">
        No cards yet. Add your first card above.
      </p>
    );
  }

  return (
    <ul aria-label="Cards" className="flex flex-col gap-3">
      {cards.map((card) => (
        <li
          key={card.id}
          className="flex flex-col gap-2 rounded-xl border border-line bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-semibold text-ink">{card.front}</span>
            <span className="text-muted">{card.back}</span>
          </div>
          <span className="shrink-0 self-start rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent-dark sm:self-center">
            Box {card.box}
          </span>
        </li>
      ))}
    </ul>
  );
}
