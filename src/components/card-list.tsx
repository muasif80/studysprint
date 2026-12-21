import type { Card } from "@/lib/cards";

export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="index-card px-5 pb-6 pt-14 text-muted">
        No cards yet. Add your first card above.
      </p>
    );
  }

  return (
    <ul aria-label="Cards" className="divide-y divide-line border-y border-line">
      {cards.map((card) => (
        <li key={card.id} className="flex items-start justify-between gap-4 px-2 py-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="font-display text-lg text-ink">{card.front}</span>
            <span className="text-muted">{card.back}</span>
          </div>
          <span className="box-badge mt-1 shrink-0">Box {card.box}</span>
        </li>
      ))}
    </ul>
  );
}
