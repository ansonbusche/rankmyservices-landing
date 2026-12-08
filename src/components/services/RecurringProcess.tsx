// The ongoing work every plan includes. Cadence is monthly because that is
// what the published plans commit to; don't change it here without changing
// the plans and fulfillment first.

const STEPS = [
  { t: "Research your market", d: "Find what potential customers search for and ask AI assistants before they hire." },
  { t: "Analyze your competition", d: "See which competitors show up instead of you, and why." },
  { t: "Optimize your website", d: "Make approved, tested improvements to pages, content and structured data." },
  { t: "Monitor performance", d: "Track search visibility, site health and customer activity where you've given us access." },
  { t: "Improve every month", d: "Reassess and refine. If the evidence doesn't support a change, we don't make one." },
  { t: "Report your progress", d: "Show completed work, what we observed and the next priorities." },
];

export function RecurringProcess() {
  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {STEPS.map((s, i) => (
        <li key={s.t} className="rounded-2xl border border-border bg-white p-6">
          <span className="font-display text-[0.85rem] font-bold text-signal-dim">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-display text-[1.1rem] font-bold text-ink">{s.t}</h3>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}
