import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { QaList } from "@/components/services/QaList";
import { GUIDES, guideBySlug } from "@/lib/guides";
import { faqPageNode } from "@/lib/qa";
import { pageMetadata } from "@/lib/seo";
import { BRAND_NAME, SITE_URL } from "@/lib/config";
import { JsonLd, ORG_ID, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

// Real case study sheets most relevant to each guide's topic.
const GUIDE_PROOF: Record<string, string[]> = {
  "seo-cost": ["commercial-hvac-seo", "roofing-seo"],
  "chatgpt-visibility": ["roofing-geo", "landscaping-geo"],
  "seo-vs-geo-vs-aeo": ["commercial-hvac-seo", "plumbing-geo"],
  "how-to-choose-an-seo-agency": ["roofing-exterior-seo", "construction-geo"],
  default: ["commercial-hvac-seo", "roofing-geo"],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return pageMetadata({ path: `/guides/${g.slug}`, title: g.title, description: g.description });
}

const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const url = `${SITE_URL}${path}`;

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: g.title, description: g.description }),
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: g.h1,
            description: g.description,
            url,
            mainEntityOfPage: { "@id": `${url}#webpage` },
            datePublished: g.updated,
            dateModified: g.updated,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            inLanguage: "en-US",
          },
          faqPageNode(path, g.faqs),
          breadcrumbSchema([
            { name: "Guides", path: "/guides" },
            { name: g.h1, path },
          ])
        )}
      />
      <Navbar light />
      <main id="main" className="flex-1 pt-[72px]">
        <article>
          <header className="border-b border-border bg-paper-alt pb-12 pt-14 sm:pb-14 sm:pt-16">
            <div className="container-page max-w-3xl">
              <nav aria-label="Breadcrumb" className="text-[0.85rem] text-ink-soft">
                <Link href="/guides" className="underline-offset-2 hover:underline">
                  Guides
                </Link>
              </nav>
              <h1 className="mt-3 font-display text-[2.1rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-[2.9rem]">
                {g.h1}
              </h1>
              <p className="mt-5 text-[1.08rem] leading-relaxed text-ink">{g.answer}</p>
              <p className="mt-4 text-[0.85rem] text-ink-soft">
                By the {BRAND_NAME} team · Updated <time dateTime={g.updated}>{fmtDate(g.updated)}</time>
              </p>
            </div>
          </header>

          <div className="bg-paper py-14 sm:py-16">
            <div className="container-page max-w-3xl">
              {g.sections.map((s) => (
                <section key={s.h} className="mb-10">
                  <h2 className="font-display text-[1.5rem] font-bold tracking-tight text-ink sm:text-[1.75rem]">{s.h}</h2>
                  {s.p.map((p) => (
                    <p key={p.slice(0, 40)} className="mt-3 text-[1rem] leading-relaxed text-ink-soft">
                      {p}
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-[1rem] leading-relaxed text-ink-soft">
                      {s.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <section className="mb-10">
                <h2 className="mb-6 font-display text-[1.5rem] font-bold tracking-tight text-ink sm:text-[1.75rem]">
                  Common questions
                </h2>
                <QaList items={g.faqs} />
              </section>

              {g.sources.length > 0 && (
                <section className="mb-10">
                  <h2 className="font-display text-[1.2rem] font-bold text-ink">Sources</h2>
                  <ul className="mt-3 space-y-1.5 text-[0.92rem]">
                    {g.sources.map((s) => (
                      <li key={s.href}>
                        <a href={s.href} rel="noopener" className="text-signal-dim underline underline-offset-2">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="rounded-2xl glass p-6">
                <h2 className="font-display text-[1.2rem] font-bold text-ink">Keep reading</h2>
                <ul className="mt-3 space-y-2">
                  {g.related.map((r) => (
                    <li key={r.href}>
                      <Link
                        href={r.href}
                        className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-signal-dim underline-offset-2 hover:underline"
                      >
                        {r.label} <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={GUIDE_PROOF[g.slug] ?? GUIDE_PROOF.default} />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
