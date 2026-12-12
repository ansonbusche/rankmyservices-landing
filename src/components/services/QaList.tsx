import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { QA } from "@/lib/qa";

/**
 * Server-rendered FAQ using native <details>/<summary>: keyboard and
 * screen-reader accessible without JavaScript, and every answer is in the
 * HTML for search engines and AI crawlers. Pair with faqPageNode() using the
 * same items so the visible questions and the structured data match.
 */
export function QaList({ items, id = "faq" }: { items: (QA & { link?: { label: string; href: string } })[]; id?: string }) {
  return (
    <div id={id} className="divide-y divide-border border-y border-border">
      {items.map((item, i) => (
        <details key={item.q} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal [&::-webkit-details-marker]:hidden">
            <h3 className="text-[1.02rem] font-medium text-ink">{item.q}</h3>
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-ink-faint transition-transform duration-300 group-open:rotate-180 group-open:text-signal"
            />
          </summary>
          <p className={`pr-10 text-[0.95rem] leading-relaxed text-ink-soft ${item.link ? "pb-3" : "pb-6"}`}>{item.a}</p>
          {item.link && (
            <p className="pb-6 text-[0.9rem]">
              <Link href={item.link.href} className="font-semibold text-signal-dim underline underline-offset-2">
                {item.link.label}
              </Link>
            </p>
          )}
        </details>
      ))}
    </div>
  );
}
