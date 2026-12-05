"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PricingTab = { id: string; label: string; content: ReactNode };

/**
 * Accessible tabs (WAI-ARIA tabs pattern, automatic activation).
 * - Default tab is set by the page; `#<id>` in the URL selects another, so
 *   /services/search-optimization#seo links straight to the SEO plans.
 * - Every panel is in the server-rendered HTML (inactive ones `hidden`), so
 *   all plans and prices stay readable to search engines and AI crawlers.
 */
export function PricingTabs({
  tabs,
  defaultId,
  label,
}: {
  tabs: PricingTab[];
  defaultId: string;
  label: string;
}) {
  const [active, setActive] = useState(defaultId);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = (scroll: boolean) => {
      const id = window.location.hash.slice(1);
      if (!tabs.some((t) => t.id === id)) return;
      setActive(id);
      if (scroll) rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    // Defer the initial read so it runs after hydration, not during render.
    const t = window.setTimeout(() => fromHash(true), 0);
    const onHash = () => fromHash(true);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", onHash);
    };
  }, [tabs]);

  function select(i: number, focus = false) {
    const id = tabs[i].id;
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
    if (focus) refs.current[i]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  }

  return (
    <div ref={rootRef} className="scroll-mt-32">
      <div
        role="tablist"
        aria-label={label}
        className="mx-auto grid max-w-3xl grid-cols-3 gap-1.5 rounded-full border border-border bg-white p-1.5"
      >
        {tabs.map((t, i) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "min-h-11 rounded-full px-3 font-display text-[0.95rem] font-bold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-dim sm:text-[1rem]",
                selected ? "bg-signal-dim text-white" : "text-ink hover:bg-paper-alt"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={t.id !== active}
          tabIndex={0}
          className="mt-10 focus-visible:outline-none"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
