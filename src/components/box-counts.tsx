import { countByBox, type StudyCard } from "@/lib/leitner";

/** Cards per Leitner box for one deck (PRD AC-S11). */
export function BoxCounts({ cards }: { cards: readonly StudyCard[] }) {
  const counts = countByBox(cards);
  const boxes = [1, 2, 3, 4, 5] as const;
  return (
    <ul aria-label="Cards per box" className="grid grid-cols-5 gap-2">
      {boxes.map((box) => (
        <li
          key={box}
          className="flex flex-col items-center rounded-xl border border-line bg-card px-2 py-3"
        >
          <span className="text-xs font-medium uppercase tracking-wide text-muted">Box {box}</span>
          <span className="text-2xl font-bold text-ink">{counts[box]}</span>
        </li>
      ))}
    </ul>
  );
}
