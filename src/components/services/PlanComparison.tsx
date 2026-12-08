import { Check, Minus } from "lucide-react";

// What each plan covers, by deliverable. Rows only restate commitments that
// are already in the published plan features (src/lib/plans.ts); capabilities
// that depend on tools or access we haven't verified (rank tracking, AI
// mention monitoring, revenue attribution) are deliberately left out.

type Cell = true | false | string;
const ROWS: { label: string; seo: Cell; geo: Cell; stack: Cell }[] = [
  { label: "Website audit to start", seo: "SEO", geo: "GEO + AEO", stack: "Combined" },
  { label: "Technical & on-page SEO", seo: true, geo: false, stack: true },
  { label: "Local search & Google Business Profile recommendations", seo: true, geo: false, stack: true },
  { label: "Citation audit & opportunity research", seo: true, geo: false, stack: true },
  { label: "Conversational query research", seo: false, geo: true, stack: true },
  { label: "Answer-first content & brand entity consistency", seo: false, geo: true, stack: true },
  { label: "AI citation opportunity research", seo: false, geo: true, stack: true },
  { label: "Schema & crawler accessibility", seo: "For search", geo: "For AI", stack: "Both" },
  { label: "New content pages each month", seo: "1–3", geo: "1", stack: "2–4" },
  { label: "Monthly website optimization", seo: true, geo: true, stack: true },
  { label: "Monthly progress report", seo: "SEO", geo: "GEO + AEO", stack: "Combined" },
];

function Value({ v }: { v: Cell }) {
  if (v === true)
    return (
      <>
        <Check aria-hidden="true" className="mx-auto size-4 text-signal-dim" strokeWidth={3} />
        <span className="sr-only">Included</span>
      </>
    );
  if (v === false)
    return (
      <>
        <Minus aria-hidden="true" className="mx-auto size-4 text-ink-faint" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span className="text-ink-soft">{v}</span>;
}

export function PlanComparison() {
  return (
    <div
      className="overflow-x-auto rounded-2xl border border-border bg-white"
      tabIndex={0}
      role="region"
      aria-label="What each plan includes"
    >
      <table className="w-full min-w-[36rem] border-collapse text-left text-[0.9rem]">
        <caption className="sr-only">What each plan includes</caption>
        <thead>
          <tr className="bg-night text-cream-on-dark">
            <th scope="col" className="px-4 py-3 font-semibold">Deliverable</th>
            <th scope="col" className="px-4 py-3 text-center font-semibold">SEO</th>
            <th scope="col" className="px-4 py-3 text-center font-semibold">GEO + AEO</th>
            <th scope="col" className="px-4 py-3 text-center font-semibold">Full Stack</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r, i) => (
            <tr key={r.label} className={i % 2 ? "bg-paper-alt/60" : ""}>
              <th scope="row" className="px-4 py-3 font-medium text-ink">{r.label}</th>
              <td className="px-4 py-3 text-center"><Value v={r.seo} /></td>
              <td className="px-4 py-3 text-center"><Value v={r.geo} /></td>
              <td className="px-4 py-3 text-center font-semibold"><Value v={r.stack} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
