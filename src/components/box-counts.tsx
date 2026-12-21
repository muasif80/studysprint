import { countByBox, type StudyCard } from "@/lib/leitner";

/** Cards per Leitner box for one deck (PRD AC-S11): five compartments seen from above. */
export function BoxCounts({ cards }: { cards: readonly StudyCard[] }) {
  const counts = countByBox(cards);
  const boxes = [1, 2, 3, 4, 5] as const;
  return (
    <ul aria-label="Cards per box" className="grid grid-cols-5 gap-1.5">
      {boxes.map((box) => (
        <li
          key={box}
          className="flex flex-col items-center gap-1 rounded-lg border border-line bg-card py-3"
        >
          <span className="text-xs font-medium text-muted">Box {box}</span>
          <span className={`text-2xl ${counts[box] > 0 ? "font-semibold text-ink" : "font-normal text-muted"}`}>
            {counts[box]}
          </span>
        </li>
      ))}
    </ul>
  );
}
