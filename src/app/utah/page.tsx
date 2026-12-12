import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { TOWNS } from "@/lib/towns";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { PlanComparison } from "@/components/services/PlanComparison";
import { QaList } from "@/components/services/QaList";
import { GEO_PRICE, NO_GUARANTEE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/config";
import { GUIDES } from "@/lib/guides";
import { UTAH_FACT, UTAH_FAQS, faqPageNode } from "@/lib/qa";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph, utahServiceSchema, webPageSchema } from "@/lib/schema";

// Utah landing page. Facts: American Fork base (owner-reported, city only),
// Utah service area (owner-confirmed objective),
// published prices and plan scope. Deliberately NOT claimed: an office or
// street address, Utah client results, reviews, or rankings. Add Utah case
// studies here only with client consent, dates and measured baselines.

const PATH = "/utah";
const title = "Utah SEO, GEO, AEO & AI Search Optimization";
const description =
  "SEO, GEO and AEO for Utah service businesses: rank in Google and local search and get recommended by AI assistants. Published monthly plans from $858.";

export const metadata: Metadata = pageMetadata({ path: PATH, title, description });

const OFFERS = [
  {
    name: "SEO",
    href: "/services/seo",
    from: fmtUsd(SEO_PRICES.local),
    line: "For customers searching Google and local results in Utah.",
    points: ["Technical & on-page SEO", "Local search & Google Business Profile recommendations", "Monthly content and optimization"],
  },
  {
    name: "GEO + AEO",
    href: "/services/geo",
    from: fmtUsd(GEO_PRICE),
    line: "For customers asking ChatGPT, Gemini or Perplexity who to hire.",
    points: ["Conversational query research", "Answer-first content & entity consistency", "Schema & AI crawler accessibility"],
  },
  {
    name: "Full Search Stack",
    href: "/services/search-optimization#full-stack",
    from: fmtUsd(STACK_PRICES.local),
    line: "Both, on one shared foundation billed once.",
    points: ["Everything in SEO and GEO + AEO", "One integrated strategy and report", "2–4 new content pages monthly"],
  },
];

const HOW = [
  {
    t: "Start from your real market",
    d: "We research the searches and AI questions your Utah customers actually use, for your services and the areas you really serve, before changing anything.",
  },
  {
    t: "Compete with the businesses that show up instead of you",
    d: "We look at who appears in Google, local results and AI answers for those searches, and what their pages do better.",
  },
  {
    t: "Fix and improve your website",
    d: "Clear service pages, direct answers, accurate business information and structured data that matches what's on the page.",
  },
  {
    t: "Measure honestly",
    d: "We report what was actually measured, and we say so plainly when data isn't available.",
  },
];

const WONT = [
  "Invent an office, address or service area you don't have",
  "Write fake reviews or testimonials",
  "Build copy-paste pages for every Utah city",
  "Promise you'll rank #1",
];

// Town pages grouped by county; American Fork (the home base) keeps its own page.
const TOWN_GROUPS: [string, { name: string; href: string }[]][] = Object.entries(
  [{ name: "American Fork", href: "/american-fork", county: "Utah County" }, ...TOWNS.map((t) => ({ name: t.name, href: `/utah/${t.slug}`, county: t.county }))].reduce<
    Record<string, { name: string; href: string }[]>
  >((acc, t) => ({ ...acc, [t.county]: [...(acc[t.county] ?? []), { name: t.name, href: t.href }] }), {})
);

export default function UtahPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: PATH, name: title, description }),
          utahServiceSchema(PATH, description),
          faqPageNode(PATH, UTAH_FAQS),
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: "Utah", path: PATH },
          ])
        )}
      />
      <Navbar hub />
      <main id="main" className="flex-1 pt-[72px]">
        <section className="border-b border-night-soft bg-night pb-14 pt-14 sm:pb-16 sm:pt-16">
          <div className="container-page">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal sm:text-[0.72rem]">
              Utah SEO &amp; AI search
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-[2.3rem] font-bold leading-[1.04] tracking-tight text-cream-on-dark sm:text-[3.4rem]">
              Utah SEO &amp; AI search optimization.{" "}
              <span className="text-signal">Get found, get recommended, get more customers.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-cream-on-dark-soft">
              {UTAH_FACT}
            </p>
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
          <div className="container-page">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                Three ways we help Utah businesses
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                The same plans and prices we publish for every client. Pick the channel your
                customers use, or both. Near our base?{" "}
                <Link href="/american-fork" className="font-semibold text-signal-dim underline underline-offset-2">
                  SEO and AI search in American Fork
                </Link>
                .
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {OFFERS.map((o) => (
                <div key={o.name} className="flex flex-col rounded-2xl glass p-6">
                  <h3 className="font-display text-[1.3rem] font-bold text-ink">{o.name}</h3>
                  <p className="mt-1 text-[0.9rem] text-ink-soft">{o.line}</p>
                  <ul className="mt-4 flex flex-1 flex-col gap-2">
                    {o.points.map((p) => (
                      <li key={p} className="flex gap-2 text-[0.88rem] leading-snug text-ink-soft">
                        <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-signal-dim" strokeWidth={3} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={o.href}
                    className="mt-5 flex items-center justify-between text-[0.92rem] font-semibold text-signal-dim underline-offset-2 hover:underline"
                  >
                    {o.name === "GEO + AEO" ? "" : "From "}
                    {o.from}/mo: see the plan
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-paper-alt py-20 sm:py-24">
          <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                Our process for Utah businesses
              </h2>
              <ol className="mt-8 flex flex-col gap-6">
                {HOW.map((h, i) => (
                  <li key={h.t} className="flex gap-4">
                    <span className="font-display text-[0.95rem] font-bold text-signal-dim">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.1rem] font-bold text-ink">{h.t}</h3>
                      <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-soft">{h.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl glass p-6 sm:p-8">
              <h2 className="font-display text-[1.25rem] font-bold text-ink">What we won&rsquo;t do</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {WONT.map((w) => (
                  <li key={w} className="text-[0.9rem] leading-snug text-ink-soft">
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.84rem] leading-relaxed text-ink-soft">{NO_GUARANTEE}</p>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                Plans and pricing
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                Full pricing by market scope is on the{" "}
                <Link href="/services/search-optimization" className="font-semibold text-signal-dim underline underline-offset-2">
                  SEO &amp; AI Search plans page
                </Link>
                .
              </p>
            </div>
            <PlanComparison />
          </div>
        </section>

        <section className="border-b border-border bg-paper-alt py-16 sm:py-20">
          <div className="container-page">
            <h2 className="max-w-2xl font-display text-[1.5rem] font-bold tracking-tight text-ink sm:text-[1.8rem]">
              Before you hire anyone, read these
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

        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <h2 className="mb-10 max-w-2xl font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
              Questions from Utah business owners
            </h2>
            <QaList items={UTAH_FAQS} />
          </div>
        </section>
        <section id="towns" className="scroll-mt-24 border-t border-border bg-paper-alt py-20 sm:py-24">
          <div className="container-page">
            <h2 className="max-w-2xl font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
              Utah towns we serve
            </h2>
            <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-ink-soft">
              We&rsquo;re based in American Fork and deliver every plan remotely, so we work with service
              businesses anywhere in Utah, and across the United States.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {TOWN_GROUPS.map(([county, towns]) => (
                <div key={county}>
                  <h3 className="font-display text-[1.05rem] font-bold text-ink">
                    {county === "Utah County" ? (
                      <Link href="/utah-county" className="underline-offset-2 hover:underline">
                        {county}
                      </Link>
                    ) : (
                      county
                    )}
                  </h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {towns.map((t) => (
                      <li key={t.href}>
                        <Link href={t.href} className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-signal-dim underline-offset-2 hover:underline">
                          {t.name} <ArrowRight aria-hidden="true" className="size-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["roofing-seo", "plumbing-geo", "landscaping-paid-search"]} description="Reported results from campaigns run by our white-label fulfilment partner in other U.S. markets, shared with permission (locations shown where available). Client names are withheld; results vary by market and account, and past performance doesn't guarantee future results." />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
