import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { QaList } from "@/components/services/QaList";
import { GEO_PRICE, NO_GUARANTEE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import { BRAND_NAME, BUSINESS_HOURS, GBP_URL, PHONE_DISPLAY, PHONE_E164, REPLY_PROMISE } from "@/lib/config";
import { TOWNS, sharedTownFaqs, townBySlug, townHref, townName } from "@/lib/towns";
import { faqPageNode } from "@/lib/qa";
import { pageMetadata } from "@/lib/seo";
import { HOW_IT_WORKS } from "@/lib/process";
import { JsonLd, breadcrumbSchema, graph, townServiceSchema, webPageSchema } from "@/lib/schema";

// Utah town pages. See src/lib/towns.ts for the facts each page may use.

export const dynamicParams = false;

export function generateStaticParams() {
  return TOWNS.map((t) => ({ town: t.slug }));
}

// Names every service the page offers; drops the brand suffix when it would push the title past 65 characters.
const meta = (name: string) => {
  const title = `${name} SEO, GEO & AI Search Optimization`;
  return { title, absoluteTitle: title.length + ` | ${BRAND_NAME}`.length > 65, description: descFor(name) };
};
const descFor = (name: string) =>
  `Rank My Services helps ${name}, Utah service businesses rank on Google and get recommended by AI assistants. Published prices, remote delivery.`;

export async function generateMetadata({ params }: { params: Promise<{ town: string }> }): Promise<Metadata> {
  const t = townBySlug((await params).town);
  if (!t) return {};
  return pageMetadata({ path: `/utah/${t.slug}`, ...meta(t.name) });
}

const PLANS = [
  { name: "SEO", href: "/services/seo", from: fmtUsd(SEO_PRICES.local), line: "Google Search and local results for the services and areas you really serve." },
  { name: "GEO + AEO", href: "/services/geo", from: fmtUsd(GEO_PRICE), line: "Clear answers and consistent business information so AI assistants can understand and recommend you." },
  { name: "Full Search Stack", href: "/services/search-optimization#full-stack", from: fmtUsd(STACK_PRICES.local), line: "Both, on one shared foundation, with one strategy and one report." },
];

export default async function TownPage({ params }: { params: Promise<{ town: string }> }) {
  const t = townBySlug((await params).town);
  if (!t) notFound();
  const path = `/utah/${t.slug}`;
  const { title, description } = meta(t.name);
  const faqs = [
    ...t.faqs,
    ...sharedTownFaqs(t, { seo: fmtUsd(SEO_PRICES.local), geo: fmtUsd(GEO_PRICE), stack: fmtUsd(STACK_PRICES.local) }),
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: title, description }),
          townServiceSchema(path, description, t.name, t.county),
          faqPageNode(path, faqs),
          breadcrumbSchema([
            { name: "Utah", path: "/utah" },
            { name: t.name, path },
          ])
        )}
      />
      <Navbar hub />
      <main id="main" className="flex-1 pt-[72px]">
        <section className="border-b border-night-soft bg-night pb-14 pt-14 sm:pb-16 sm:pt-16">
          <div className="container-page">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal sm:text-[0.72rem]">
              {t.name}, Utah &middot; {t.county}
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-[2.3rem] font-bold leading-[1.04] tracking-tight text-cream-on-dark sm:text-[3.4rem]">
              SEO, GEO and AI search optimization for businesses in <span className="text-signal">{t.name}, Utah</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-cream-on-dark-soft">{t.intro}</p>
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
            <p className="mt-4 text-[0.88rem] text-cream-on-dark-soft">
              {REPLY_PROMISE} {BUSINESS_HOURS.display}.
            </p>
          </div>
        </section>

        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                Local search in {t.name}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">
                {t.name} is {t.where}. {t.local}
              </p>
              <h2 className="mt-10 font-display text-[1.4rem] font-bold tracking-tight text-ink sm:text-[1.6rem]">
                How much does SEO cost in {t.name}, Utah?
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                SEO starts at {fmtUsd(SEO_PRICES.local)} a month, GEO + AEO is {fmtUsd(GEO_PRICE)} a month, and the
                Full Search Stack starts at {fmtUsd(STACK_PRICES.local)} a month. The price depends on how many
                markets you compete in, not on the town you are based in.
              </p>
              <ul className="mt-5 flex flex-col gap-4">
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
                <h2 className="font-display text-[1.25rem] font-bold text-ink">How it works</h2>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-[0.9rem] leading-relaxed text-ink-soft">
                  {HOW_IT_WORKS.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                  Rank My Services is based in American Fork, Utah, and delivers every plan remotely by video call,
                  phone and email. You get the same published prices and the same monthly report as every client.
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
              <div className="rounded-2xl glass p-6 sm:p-8">
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Other Utah towns we serve</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.nearby.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={townHref(slug)}
                        className="inline-block rounded-full border border-border px-3 py-1.5 text-[0.85rem] text-ink-soft hover:border-signal-dim hover:text-ink"
                      >
                        {townName(slug)}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.88rem] leading-relaxed text-ink-soft">
                  See{" "}
                  <Link href="/utah#towns" className="font-semibold text-signal-dim underline underline-offset-2">
                    every Utah town we serve
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <h2 className="mb-10 max-w-2xl font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
              Questions from {t.name} business owners
            </h2>
            <QaList items={faqs} />
          </div>
        </section>

        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip
              ids={t.caseStudies}
              description="Reported results from campaigns run by our white-label fulfilment partner in other U.S. markets, shared with permission (locations shown where available). Client names are withheld; results vary by market and account, and past performance doesn't guarantee future results."
            />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
