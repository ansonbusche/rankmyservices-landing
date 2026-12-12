import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { ServiceTabs } from "@/components/services/ServiceTabs";
import { PlanCard } from "@/components/services/PlanCard";
import { PlanSections } from "@/components/services/PlanSections";
import { FoundationNote } from "@/components/services/FoundationNote";
import { PlanComparison } from "@/components/services/PlanComparison";
import { RecurringProcess } from "@/components/services/RecurringProcess";
import { QaList } from "@/components/services/QaList";
import { HUB_FACT, HUB_FAQS, faqPageNode } from "@/lib/qa";
import { LIBRARY_BY_PAGE, libraryQa } from "@/lib/faq-library";
import { AGREEMENT_QA } from "@/lib/service-faqs";
import {
  FOUNDATION,
  FOUNDATION_FOOTNOTE,
  GEO_PLAN,
  NO_GUARANTEE,
  SCOPE_ROWS,
  SEO_NATIONAL_NOTE,
  SEO_PLANS,
  STACK_INCLUDES,
  STACK_PLANS,
  fmtUsd,
  savings,
} from "@/lib/plans";
import { pageMetadata } from "@/lib/seo";
import { HowItWorks, LeadQuestion } from "@/components/HowItWorks";
import { JsonLd, breadcrumbSchema, graph, hubServiceSchema, webPageSchema } from "@/lib/schema";

const PATH = "/services/search-optimization";
const title = "SEO, GEO + AEO & Full Stack Plans and Pricing";
const description =
  "Compare SEO plans from $858/mo, GEO + AEO for AI search at $985/mo, or the Full Search Stack from $1,497/mo: one strategy for Google, local and AI search.";

export const metadata: Metadata = pageMetadata({ path: PATH, title, description });

// Plan questions, then the library questions about monthly work, cancelling and ownership.
const PLAN_FAQS = [...HUB_FAQS, ...libraryQa(...LIBRARY_BY_PAGE.hub), AGREEMENT_QA];

const CHOICES = [
  { id: "seo", name: "SEO", line: "Traditional & local search", from: SEO_PLANS[0].price },
  { id: "geo-aeo", name: "GEO + AEO", line: "AI search & answers", from: GEO_PLAN.price },
  { id: "full-stack", name: "Full Search Stack", line: "Complete search optimization", from: STACK_PLANS[0].price },
];

const regional = savings(SCOPE_ROWS[1])!;

function ScopeNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mx-auto mt-6 max-w-3xl rounded-xl glass px-5 py-4 text-[0.88rem] leading-relaxed text-ink-soft">
      {children}
    </p>
  );
}

function ComparisonTable() {
  return (
    <div
      className="mt-10 overflow-x-auto rounded-2xl glass"
      tabIndex={0}
      role="region"
      aria-label="Monthly price by market scope"
    >
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.9rem]">
        <caption className="sr-only">Monthly price by market scope</caption>
        <thead>
          <tr className="bg-night text-cream-on-dark">
            <th scope="col" className="px-4 py-3 font-semibold">Scope</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">SEO only</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">GEO + AEO</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">Full Stack</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">You save</th>
          </tr>
        </thead>
        <tbody>
          {SCOPE_ROWS.map((row, i) => {
            const s = savings(row);
            return (
              <tr key={row.scope} className={i % 2 ? "bg-paper-alt/60" : ""}>
                <th scope="row" className="px-4 py-3 font-medium text-ink">{row.scope}</th>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-ink-soft">
                  {row.seo === null ? "Custom" : fmtUsd(row.seo)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-ink-soft">{fmtUsd(row.geo)}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-semibold tabular-nums text-ink">
                  {row.stack === null ? "Custom" : fmtUsd(row.stack)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-signal-dim">
                  {s ? `${fmtUsd(s.save)}/mo (${s.pct}%)` : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function SearchOptimizationHub() {
  const tabs = [
    {
      id: "seo",
      label: "SEO",
      content: (
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SEO_PLANS.map((t) => (
              <PlanCard key={t.name} tier={t} />
            ))}
          </div>
          <ScopeNote>
            <strong className="font-semibold text-ink">National &amp; multi-state: </strong>
            {SEO_NATIONAL_NOTE.replace("National & multi-state SEO is ", "")}{" "}
            <Link href="#book" className="font-semibold text-signal-dim underline underline-offset-2">Get in touch</Link>.
            <span className="mt-2 block">
              More on what SEO covers:{" "}
              <Link href="/services/seo" className="font-semibold text-signal-dim underline underline-offset-2">SEO plans &amp; case studies</Link>.
            </span>
          </ScopeNote>
        </>
      ),
    },
    {
      id: "geo-aeo",
      label: "GEO + AEO",
      content: (
        <>
          <div className="mx-auto grid max-w-md grid-cols-1 gap-5">
            <PlanCard tier={GEO_PLAN} />
          </div>
          <ScopeNote>
            Regional SEO plus GEO + AEO bought separately: {fmtUsd(regional.separate)}/mo. As the{" "}
            <a href="#full-stack" className="font-semibold text-signal-dim underline underline-offset-2">
              Regional Stack in the Full Search Stack
            </a>
            : {fmtUsd(regional.separate - regional.save)}/mo, saving {fmtUsd(regional.save)}/mo (about {regional.pct}%).{" "}
            <Link href="/services/geo" className="font-semibold text-signal-dim underline underline-offset-2">
              GEO + AEO in detail
            </Link>
            .
          </ScopeNote>
        </>
      ),
    },
    {
      id: "full-stack",
      label: "Full Stack",
      content: (
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {STACK_PLANS.map((t) => (
              <PlanCard key={t.name} tier={t} />
            ))}
          </div>
          <div className="mt-8 rounded-2xl glass p-6 sm:p-8">
            <h3 className="font-display text-[1.15rem] font-bold text-ink">Every stack includes</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2">
              {STACK_INCLUDES.map((f) => (
                <li key={f} className="flex gap-2 text-[0.9rem] leading-snug text-ink-soft">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal-dim" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <ComparisonTable />
          <p className="mt-3 text-[0.84rem] text-ink-soft">
            Stack prices replace buying SEO and GEO + AEO separately; the shared foundation is done
            and billed once. National &amp; multi-state is quoted on a call.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: PATH, name: title, description }),
          hubServiceSchema(),
          faqPageNode(PATH, PLAN_FAQS),
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: "SEO & AI Search", path: PATH },
          ])
        )}
      />
      <Navbar hub activeSlug="search-optimization" />
      <main id="main" className="flex-1 pt-[72px]">
        <ServiceTabs activeSlug="search-optimization" />

        <section className="border-b border-night-soft bg-night pb-14 pt-14 sm:pb-16 sm:pt-16">
          <div className="container-page">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal sm:text-[0.72rem]">
              Plans and pricing
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-[2.3rem] font-bold leading-[1.04] tracking-tight text-cream-on-dark sm:text-[3.4rem]">
              SEO, GEO &amp; AEO Plans:{" "}
              <span className="block sm:inline">Rank Higher. Get Discovered.</span>{" "}
              <span className="text-signal">Become the Answer.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-cream-on-dark">
              Powerful search and AI visibility solutions designed to help your business get found, earn
              trust and attract more customers.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-7 py-3.5 text-[0.98rem] font-semibold text-night shadow-[0_10px_30px_-10px_rgba(255,77,46,0.7)] transition-colors hover:bg-signal-dim focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                Book Your Free Visibility Audit <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-full border border-border-on-dark px-7 py-3.5 text-[0.98rem] font-semibold text-cream-on-dark transition-colors hover:border-cream-on-dark-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                Explore Our Plans
              </a>
            </div>
            <p className="mt-7 max-w-2xl text-[0.98rem] leading-relaxed text-cream-on-dark-soft">
              {HUB_FACT}
            </p>
            <p className="mt-2 max-w-2xl text-[0.84rem] leading-relaxed text-cream-on-dark-soft/80">
              {NO_GUARANTEE}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {CHOICES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className={`group flex flex-col rounded-2xl border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                    c.id === "full-stack"
                      ? "border-signal bg-signal-soft-dark"
                      : "border-border-on-dark bg-white/[0.04] hover:border-cream-on-dark-soft"
                  }`}
                >
                  <span className="font-display text-[1.3rem] font-bold text-cream-on-dark">{c.name}</span>
                  <span className="mt-1 text-[0.88rem] text-cream-on-dark-soft">{c.line}</span>
                  <span className="mt-4 flex items-center justify-between text-[0.88rem] font-semibold text-cream-on-dark">
                    {c.id === "geo-aeo" ? "" : "From "}${c.from}/mo
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="font-display text-[1.9rem] font-bold tracking-tight text-ink sm:text-[2.3rem]">
                One pricing section. Three ways to buy.
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                SEO plans differ by monthly content and market scope, not by holding back essential
                optimization. The Full Stack combines SEO with GEO + AEO without paying for the
                foundation twice.
              </p>
            </div>
            <PlanSections sections={tabs} label="Jump to a plan group" />
            <ScopeNote>
              <strong className="font-semibold text-ink">Scope: </strong>
              {NO_GUARANTEE}
            </ScopeNote>
          </div>
        </section>

        <section className="border-b border-border bg-paper-alt py-20 sm:py-24">
          <div className="container-page">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                The shared search foundation
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                Every SEO and Full Stack plan starts here. Bundled clients get it once, not twice.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {FOUNDATION.map((g) => (
                <div key={g.title} className="rounded-2xl glass p-6">
                  <h3 className="font-display text-[1.15rem] font-bold text-ink">{g.title}</h3>
                  <ul className="mt-4 flex flex-col gap-2">
                    {g.items.map((item) => (
                      <li key={item} className="flex gap-2 text-[0.88rem] leading-snug text-ink-soft">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-signal-dim" strokeWidth={3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <FoundationNote>{FOUNDATION_FOOTNOTE}</FoundationNote>
          </div>
        </section>

        <section id="compare" className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                What each plan includes
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                SEO covers Google Search and local results. GEO + AEO covers AI assistants and
                answer-ready content. The Full Stack covers both, with shared work done once.
              </p>
            </div>
            <PlanComparison />
          </div>
        </section>

        <section id="process" className="border-b border-border bg-paper-alt py-20 sm:py-24">
          <div className="container-page">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                We don&rsquo;t optimize once. We keep competing.
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                Search changes every month, and so do your competitors. Every plan includes this
                monthly cycle.
              </p>
            </div>
            <RecurringProcess />
          </div>
        </section>

        <HowItWorks />
        <LeadQuestion q={HUB_FAQS[0].q} a={HUB_FAQS[0].a} />
        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                More SEO and AI search questions, answered
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                Working with a Utah business?{" "}
                <Link href="/utah" className="font-semibold text-signal-dim underline underline-offset-2">
                  See SEO, GEO &amp; AEO for Utah businesses
                </Link>
                . Comparing options?{" "}
                <Link href="/guides/seo-cost" className="font-semibold text-signal-dim underline underline-offset-2">
                  What SEO costs
                </Link>{" "}
                and{" "}
                <Link href="/guides/seo-vs-geo-vs-aeo" className="font-semibold text-signal-dim underline underline-offset-2">
                  SEO vs GEO vs AEO
                </Link>
                .
              </p>
            </div>
            <QaList items={PLAN_FAQS.slice(1)} id="questions" />
          </div>
        </section>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["commercial-hvac-seo", "landscaping-geo", "roofing-seo"]} />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
