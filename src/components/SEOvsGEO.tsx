"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const SEO_ITEMS = ["Keywords", "Search rankings", "Organic clicks", "Blue links"];
const GEO_ITEMS = [
  "AI recommendations",
  "Brand mentions",
  "Citations",
  "Entity authority",
  "AI share of voice",
];

export function SEOvsGEO() {
  const pathname = usePathname();
  const onSeoPage = pathname === "/services/seo";

  return (
    <section id="what-is-geo" className="border-t border-border bg-paper-alt py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          title="Your customers use Google and AI assistants. We work on both."
          description="Google still mostly hands back a list of links. ChatGPT, Claude, Gemini, and Perplexity hand back an answer. Doing well in one doesn't mean you show up in the other, so we offer both, separately or together."
          align="center"
          className="mx-auto"
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl glass glass-hover p-8">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ink">
                SEO
              </p>
              <p className="mt-2 text-[1.15rem] font-semibold text-ink">
                Goal: rank a webpage.
              </p>
              <ul className="mt-6 space-y-3">
                {SEO_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[0.95rem] text-ink">
                    <Check className="size-4 shrink-0 text-ink" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-2xl glass glass-hover border-signal/60 p-8 shadow-[0_30px_60px_-30px_rgba(255,77,46,0.55)]">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal">
                GEO / AI Search Visibility
              </p>
              <p className="mt-2 text-[1.15rem] font-semibold text-ink">
                Goal: become part of the answer.
              </p>
              <ul className="mt-6 space-y-3">
                {GEO_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[0.95rem] text-ink">
                    <Check className="size-4 shrink-0 text-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-14 max-w-xl text-center text-[1.15rem] font-medium leading-snug text-ink">
            SEO helps search engines find and rank your pages.
            <br />
            GEO helps AI assistants understand your business and describe it accurately.
            <br />
            <span className="text-signal">Both run in the same monthly cycle.</span>
          </p>
        </Reveal>

        {!onSeoPage && (
          <Reveal delay={240}>
            <div className="mx-auto mt-10 flex justify-center">
              <Link
                href="/services/seo#seo-services"
                className="group inline-flex items-center gap-2 text-[0.95rem] font-semibold text-ink underline decoration-border-strong decoration-2 underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
              >
                See everything included in our SEO services
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
