import type { ReactNode } from "react";

export type PlanSection = { id: string; label: string; content: ReactNode };

/**
 * Every plan group shown in full, one after another, with a jump bar at the top.
 * Replaces the earlier tab control: nothing on the page is hidden, so visitors,
 * search engines and AI crawlers all see the same plans and prices, and the
 * existing #seo, #geo-aeo and #full-stack links keep working.
 */
export function PlanSections({ sections, label }: { sections: PlanSection[]; label: string }) {
  return (
    <div>
      <nav aria-label={label} className="mx-auto grid max-w-3xl grid-cols-3 gap-1.5 rounded-full glass p-1.5">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="flex min-h-11 items-center justify-center rounded-full px-3 text-center font-display text-[0.95rem] font-bold tracking-tight text-ink transition-colors hover:bg-paper-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-dim sm:text-[1rem]"
          >
            {s.label}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-16">
        {sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-32">
            <h3
              id={`${s.id}-heading`}
              className="mb-6 text-center font-display text-[1.5rem] font-bold tracking-tight text-ink sm:text-[1.8rem]"
            >
              {s.label} plans
            </h3>
            {s.content}
          </section>
        ))}
      </div>
    </div>
  );
}
