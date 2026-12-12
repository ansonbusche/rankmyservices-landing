import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { QaList } from "@/components/services/QaList";
import { GEO_PRICE, NO_GUARANTEE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import { GBP_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/config";
import { GUIDES } from "@/lib/guides";
import { TOWNS } from "@/lib/towns";
import { AMERICAN_FORK_FACT, AMERICAN_FORK_FAQS, UTAH_COUNTY_AREAS, faqPageNode } from "@/lib/qa";
import { pageMetadata } from "@/lib/seo";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd, americanForkServiceSchema, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

// American Fork is the company's real base (fact base-american-fork, city only), so this is one genuine
// home-city page, not a copy-paste city page. Facts used: base city, Utah service area (service-area-utah),
// published prices, verified Google Business Profile (gbp-profile) and the brand-separation statement
// (fact brand-not-affiliated) and in-person or online meetings for Utah County clients (fact in-person-or-online).
// Not claimed: an office or street address, local clients, reviews or rankings.

const PATH = "/american-fork";
const title = "American Fork SEO, GEO & AI Search Optimization";
const description =
  "Rank My Services is an SEO, GEO and AEO agency based in American Fork, Utah, helping Utah County service businesses rank on Google and get recommended by AI.";

export const metadata: Metadata = pageMetadata({ path: PATH, title, description, absoluteTitle: true });

const PLANS = [
  { name: "SEO", href: "/services/seo", from: fmtUsd(SEO_PRICES.local), line: "Google Search and local results for the services and areas you really serve." },
  { name: "GEO + AEO", href: "/services/geo", from: fmtUsd(GEO_PRICE), line: "Clear answers and consistent business information so AI assistants can understand and recommend you." },
  { name: "Full Search Stack", href: "/services/search-optimization#full-stack", from: fmtUsd(STACK_PRICES.local), line: "Both, on one shared foundation, with one strategy and one report." },
];

export default function AmericanForkPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: PATH, name: title, description }),
          americanForkServiceSchema(PATH, description),
          faqPageNode(PATH, AMERICAN_FORK_FAQS),
          breadcrumbSchema([
            { name: "Utah", path: "/utah" },
            { name: "American Fork", path: PATH },
          ])
        )}
      />
      <Navbar hub />
      <main id="main" className="flex-1 pt-[72px]">
        <section className="border-b border-night-soft bg-night pb-14 pt-14 sm:pb-16 sm:pt-16">
          <div className="container-page">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal sm:text-[0.72rem]">
              American Fork, Utah
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-[2.3rem] font-bold leading-[1.04] tracking-tight text-cream-on-dark sm:text-[3.4rem]">
              SEO, GEO and AI search optimization agency in <span className="text-signal">American Fork, Utah</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-cream-on-dark-soft">{AMERICAN_FORK_FACT}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-6 py-3 text-[0.95rem] font-semibold text-night transition-colors hover:bg-signal-dim focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                Get started <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={`tel:${PHONE_E164}`}
                className="inline-flex items-center justify-center rounded-full border border-border-on-dark px-6 py-3 text-[0.95rem] font-semibold text-cream-on-dark hover:border-cream-on-dark-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                What we do for American Fork businesses
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">
                Customers in American Fork find local services two ways now: searching Google and Google Maps, and
                asking AI assistants like ChatGPT who to hire. We work on both. We start from the searches and
                questions your customers actually use, look at which competitors show up instead of you, and then
                improve your website and business information one tested change at a time.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {PLANS.map((p) => (
                  <li key={p.name} className="rounded-2xl glass p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-[1.15rem] font-bold text-ink">{p.name}</h3>
                      <Link href={p.href} className="text-[0.9rem] font-semibold text-signal-dim underline-offset-2 hover:underline">
                        {p.name === "GEO + AEO" ? "" : "From "}
                        {p.from}/mo
                      </Link>
                    </div>
                    <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-soft">{p.line}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.84rem] leading-relaxed text-ink-soft">{NO_GUARANTEE}</p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl glass p-6 sm:p-8">
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Utah County areas we serve</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {UTAH_COUNTY_AREAS.map((a) => {
                    const town = TOWNS.find((t) => t.name === a);
                    return (
                      <li key={a}>
                        {town ? (
                          <Link href={`/utah/${town.slug}`} className="inline-block rounded-full border border-border px-3 py-1.5 text-[0.85rem] text-signal-dim hover:border-signal-dim">
                            {a}
                          </Link>
                        ) : (
                          <span className="inline-block rounded-full border border-border px-3 py-1.5 text-[0.85rem] text-ink-soft">{a}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-[0.88rem] leading-relaxed text-ink-soft">
                  Plus the rest of Utah and the United States. If you&rsquo;re in Utah County, we can meet in
                  person or online. See{" "}
                  <Link href="/utah-county" className="font-semibold text-signal-dim underline underline-offset-2">
                    how we work across Utah County
                  </Link>{" "}
                  and{" "}
                  <Link href="/utah" className="font-semibold text-signal-dim underline underline-offset-2">
                    across Utah
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-2xl glass p-6 sm:p-8">
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Which Rank My Services?</h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                  Rank My Services is the American Fork, Utah agency at rankmyservices.io. We are not affiliated
                  with other businesses that use a similar name, including rankmyservices.com.
                </p>
                <a
                  href={GBP_URL}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-signal-dim underline-offset-2 hover:underline"
                >
                  <MapPin aria-hidden="true" className="size-4" /> Find us on Google
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-paper-alt py-16 sm:py-20">
          <div className="container-page">
            <h2 className="max-w-2xl font-display text-[1.5rem] font-bold tracking-tight text-ink sm:text-[1.8rem]">
              Guides for American Fork business owners
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl glass px-5 py-4 text-[0.95rem] font-semibold text-ink hover:border-signal-dim"
                  >
                    {g.h1}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-signal-dim" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <HowItWorks />

        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <h2 className="mb-10 max-w-2xl font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
              Questions from American Fork business owners
            </h2>
            <QaList items={AMERICAN_FORK_FAQS} />
          </div>
        </section>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["lawn-care-seo", "construction-geo", "hvac-paid-search"]} description="Reported results from campaigns run by our white-label fulfilment partner in other U.S. markets, shared with permission (locations shown where available). Client names are withheld; results vary by market and account, and past performance doesn't guarantee future results." />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
