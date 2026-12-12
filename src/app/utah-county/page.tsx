import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { QaList } from "@/components/services/QaList";
import { HowItWorks } from "@/components/HowItWorks";
import { GEO_PRICE, NO_GUARANTEE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import { GBP_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/config";
import { TOWNS } from "@/lib/towns";
import { UTAH_COUNTY_AREAS, UTAH_COUNTY_FACT, UTAH_COUNTY_FAQS, faqPageNode } from "@/lib/qa";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph, utahCountyServiceSchema, webPageSchema } from "@/lib/schema";

// Utah County hub between /utah (state) and /american-fork (home city), added on Day 0
// (2026-12-11) for the county-level searches in the 30-day plan. It links every Utah County
// town page instead of repeating them. Facts: see UTAH_COUNTY_FACT in qa.ts. Not claimed: an
// office or street address, local clients, reviews or rankings.

const PATH = "/utah-county";
const title = "Utah County SEO, GEO & AI Search Optimization";
const description =
  "SEO, GEO and AI search optimization for Utah County service businesses, from an agency based in American Fork. Published prices; meet in person or online.";

export const metadata: Metadata = pageMetadata({ path: PATH, title, description });

const COUNTY_TOWNS = [
  {
    name: "American Fork",
    href: "/american-fork",
    where: "our home base, between Lehi and Pleasant Grove",
  },
  ...TOWNS.filter((t) => t.county === "Utah County").map((t) => ({ name: t.name, href: `/utah/${t.slug}`, where: t.where })),
];

const OTHER_AREAS = UTAH_COUNTY_AREAS.filter((a) => !COUNTY_TOWNS.some((t) => t.name === a));

const PLANS = [
  { name: "SEO", href: "/services/seo", from: fmtUsd(SEO_PRICES.local), line: "Google Search, Google Maps and local results for the services and Utah County areas you really serve." },
  { name: "GEO + AEO", href: "/services/geo", from: fmtUsd(GEO_PRICE), line: "Clear answers and consistent business information so AI assistants can understand and recommend you." },
  { name: "Full Search Stack", href: "/services/search-optimization#full-stack", from: fmtUsd(STACK_PRICES.local), line: "Both, on one shared foundation, with one strategy and one report." },
];

export default function UtahCountyPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: PATH, name: title, description }),
          utahCountyServiceSchema(PATH, description, [...COUNTY_TOWNS.map((t) => t.name), ...OTHER_AREAS]),
          faqPageNode(PATH, UTAH_COUNTY_FAQS),
          breadcrumbSchema([
            { name: "Utah", path: "/utah" },
            { name: "Utah County", path: PATH },
          ])
        )}
      />
      <Navbar hub />
      <main id="main" className="flex-1 pt-[72px]">
        <section className="border-b border-night-soft bg-night pb-14 pt-14 sm:pb-16 sm:pt-16">
          <div className="container-page">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal sm:text-[0.72rem]">
              Utah County, Utah
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-[2.3rem] font-bold leading-[1.04] tracking-tight text-cream-on-dark sm:text-[3.4rem]">
              SEO, GEO and AI search optimization for <span className="text-signal">Utah County</span> businesses
            </h1>
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-cream-on-dark-soft">{UTAH_COUNTY_FACT}</p>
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
                How Utah County customers look for a business
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">
                Utah County runs from Lehi and the Silicon Slopes down to Spanish Fork, Payson and Santaquin, and new
                neighborhoods keep going up along I-15 and around Utah Lake. With so many new neighborhoods, plenty of
                customers don&rsquo;t have a go-to plumber or roofer yet, so they search: the service plus their
                city, &ldquo;near me&rdquo;, or a question to ChatGPT like &ldquo;who&rsquo;s the best roofer in Utah
                County?&rdquo;
              </p>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">
                Google and the AI assistants can only recommend what they can find and check. That means a website
                that plainly says what you do and where, the same name, phone number and details everywhere you&rsquo;re
                listed, and pages that answer what customers actually ask. We start with the services and cities that
                already bring you the most work, and we change one thing at a time so we can tell what helped.
              </p>
              <h2 className="mt-12 font-display text-[1.5rem] font-bold tracking-tight text-ink sm:text-[1.8rem]">
                Plans and pricing
              </h2>
              <ul className="mt-6 flex flex-col gap-4">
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
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Meet in person or online</h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                  If your business is in Utah County, we&rsquo;re glad to sit down in person. A video call works just as
                  well if that&rsquo;s easier. Either way, the month-to-month work is done remotely and you get a
                  written report every month.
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

        <section id="towns" className="scroll-mt-24 border-b border-border bg-paper-alt py-16 sm:py-20">
          <div className="container-page">
            <h2 className="max-w-2xl font-display text-[1.5rem] font-bold tracking-tight text-ink sm:text-[1.8rem]">
              Utah County cities we serve
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {COUNTY_TOWNS.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="flex h-full flex-col gap-1 rounded-xl glass px-5 py-4 hover:border-signal-dim">
                    <span className="inline-flex items-center gap-2 text-[0.98rem] font-semibold text-ink">
                      {t.name} <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-signal-dim" />
                    </span>
                    <span className="text-[0.88rem] leading-relaxed text-ink-soft">{t.name} is {t.where}.</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft">
              We also work with businesses in {OTHER_AREAS.join(", ")} and the rest of Utah County, and across{" "}
              <Link href="/utah" className="font-semibold text-signal-dim underline underline-offset-2">
                Utah
              </Link>
              .
            </p>
          </div>
        </section>

        <HowItWorks />

        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <h2 className="mb-10 max-w-2xl font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
              Questions from Utah County business owners
            </h2>
            <QaList items={UTAH_COUNTY_FAQS} />
          </div>
        </section>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["roofing-seo", "landscaping-geo", "plumbing-geo"]} description="Reported results from campaigns run by our white-label fulfilment partner in other U.S. markets, shared with permission (locations shown where available). Client names are withheld; results vary by market and account, and past performance doesn't guarantee future results." />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
