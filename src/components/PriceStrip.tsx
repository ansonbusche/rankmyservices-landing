import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { GEO_PRICE, NO_GUARANTEE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import { getServiceBySlug } from "@/lib/servicesData";
import { cn } from "@/lib/utils";

const HUB = "/services/search-optimization";

function lowest(slug: string) {
  const s = getServiceBySlug(slug);
  if (!s) return null;
  return Math.min(...s.tiers.map((t) => Number(t.price.replace(/[^0-9.]/g, ""))));
}

/**
 * Homepage price summary. Every number is read from plans.ts / servicesData.ts
 * (the same source as the plan pages and the FAQ), so they cannot disagree.
 */
export function PriceStrip() {
  const cards = [
    {
      name: "SEO",
      from: true,
      price: SEO_PRICES.local,
      note: `Three plans by market scope, up to ${fmtUsd(SEO_PRICES.metro)}/mo. National SEO is quoted.`,
      href: "/services/seo",
    },
    {
      name: "GEO + AEO",
      from: false,
      price: GEO_PRICE,
      note: "One plan for AI search: ChatGPT, Claude, Gemini, Perplexity and Google AI Overviews.",
      href: "/services/geo",
    },
    {
      name: "Full Search Stack",
      from: true,
      price: STACK_PRICES.local,
      note: `SEO and GEO + AEO together, shared foundation billed once. Recommended: Regional Stack, ${fmtUsd(STACK_PRICES.regional)}/mo.`,
      href: `${HUB}#full-stack`,
      recommended: true,
    },
  ];
  const gads = lowest("google-ads");
  const mads = lowest("meta-ads");

  return (
    <section id="pricing" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          title="What it costs, up front."
          description="Published monthly prices, no quote needed to see them. Pick a plan here or start with the free AI visibility check."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.name} delay={i * 60}>
              <a
                href={c.href}
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border bg-white p-7 transition-colors hover:border-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                  c.recommended ? "border-signal" : "border-border"
                )}
              >
                {c.recommended && (
                  <span className="absolute -top-3 left-7 rounded-full bg-signal-dim px-3 py-1 text-[0.75rem] font-semibold text-white">
                    Recommended
                  </span>
                )}
                <p className="font-display text-[1.25rem] font-bold text-ink">{c.name}</p>
                <p className="mt-4 flex items-baseline gap-1.5 text-ink">
                  {c.from && <span className="text-[0.9rem] text-ink-soft">from</span>}
                  <span className="font-display text-[2.6rem] font-bold leading-none tracking-tight">
                    {fmtUsd(c.price)}
                  </span>
                  <span className="text-[0.95rem] text-ink-soft">/mo</span>
                </p>
                <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{c.note}</p>
                <span className="mt-6 text-[0.92rem] font-semibold text-signal-dim">See what&rsquo;s included &rarr;</span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.95rem] text-ink-soft">
            {gads !== null && (
              <>
                Google Ads management from <strong className="text-ink">{fmtUsd(gads)}/mo</strong>
              </>
            )}
            {gads !== null && mads !== null && " · "}
            {mads !== null && (
              <>
                Meta Ads from <strong className="text-ink">{fmtUsd(mads)}/mo</strong>
              </>
            )}
            , each with a one-time setup fee.
          </p>
          <LinkButton href={HUB} variant="outline" className="shrink-0">
            Compare all plans
          </LinkButton>
        </div>
        <p className="mt-4 text-[0.82rem] leading-relaxed text-ink-soft">{NO_GUARANTEE}</p>
      </div>
    </section>
  );
}
