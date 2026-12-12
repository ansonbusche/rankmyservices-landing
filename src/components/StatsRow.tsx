import { cn } from "@/lib/utils";

// Every figure here is a fact already published elsewhere on the site
// (plans.ts, REPLY_PROMISE). No performance or tracking claims.
const STATS = [
  { value: 3, suffix: "", label: "SEO plans, priced by market scope" },
  { value: 985, prefix: "$", suffix: "/mo", label: "GEO + AEO plan, one published price" },
  { value: 1, suffix: " day", label: "Business day to get a reply" },
  { value: 2, suffix: "-in-1", label: "SEO and GEO, same cycle" },
];

function Stat({
  value,
  prefix = "",
  suffix,
  label,
  index,
}: {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  index: number;
}) {
  // Rendered as plain text (no count-up animation) so crawlers, AI assistants
  // and visitors without scripts read the real figure instead of "0".
  // 2-col grid on mobile, 4-col on desktop — right/bottom borders differ
  // per breakpoint, so each index has its own explicit border recipe
  // rather than one formula trying to cover both layouts.
  const BORDER_RECIPES = [
    "border-r border-b sm:border-b-0", // index 0
    "border-r-0 border-b sm:border-r sm:border-b-0", // index 1
    "border-r", // index 2
    "border-r-0", // index 3
  ];

  return (
    <div
      className={cn("min-w-0 border-border p-5 text-left sm:p-8", BORDER_RECIPES[index])}
    >
      <div className="font-display text-[1.55rem] font-black tabular-nums text-ink min-[380px]:text-[2rem] sm:text-[2.4rem]">
        {prefix}
        {value}
        {suffix}
      </div>
      <p className="mt-1.5 text-[0.86rem] text-ink-soft">{label}</p>
    </div>
  );
}

export function StatsRow() {
  return (
    <section className="border-b border-border bg-paper">
      <div className="container-page grid grid-cols-2 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <Stat key={s.label} {...s} index={i} />
        ))}
      </div>
    </section>
  );
}
