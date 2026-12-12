import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { PUBLISHED_CASE_STUDIES, caseStudyBySlug } from "@/lib/client-case-studies";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, ORG_ID, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/config";

// Template for approved client case studies (src/lib/client-case-studies.ts). Only
// approved studies with recorded consent get a page; every other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED_CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = caseStudyBySlug((await params).slug);
  if (!c) return {};
  return pageMetadata({ path: `/case-studies/${c.slug}`, title: c.title, description: c.description });
}

const H2 = "font-display text-[1.4rem] font-bold text-ink";

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseStudyBySlug((await params).slug);
  if (!c) notFound();
  const path = `/case-studies/${c.slug}`;
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: c.title, description: c.description }),
          {
            "@type": "Article",
            "@id": `${SITE_URL}${path}#article`,
            headline: c.title,
            description: c.description,
            dateModified: c.updated,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            mainEntityOfPage: `${SITE_URL}${path}`,
          },
          breadcrumbSchema([{ name: c.title, path }])
        )}
      />
      <Navbar hub />
      <main id="main" className="flex-1 bg-paper pt-[72px]">
        <article className="container-page max-w-3xl py-16 sm:py-20 text-[0.98rem] leading-relaxed text-ink-soft">
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal-dim">
            {c.industry} · {c.location} · {c.dateRange}
          </p>
          <h1 className="mt-3 font-display text-[2.2rem] font-bold leading-tight tracking-tight text-ink">{c.title}</h1>
          <p className="mt-4">{c.description}</p>
          <h2 className={`mt-10 ${H2}`}>Where they started</h2>
          <p className="mt-3">{c.startingPoint}</p>
          <h2 className={`mt-10 ${H2}`}>The goal</h2>
          <p className="mt-3">{c.objective}</p>
          <h2 className={`mt-10 ${H2}`}>What we did</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {c.workDone.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          {c.auditComparison?.length ? (
            <>
              <h2 className={`mt-10 ${H2}`}>Before and after audit</h2>
              <p className="mt-3 text-[0.88rem]">Audit scores measure how well a site meets a checklist. They do not measure rankings, traffic or revenue.</p>
              <ul className="mt-3 space-y-2">
                {c.auditComparison.map((a) => (
                  <li key={a.measure}>
                    <strong className="text-ink">{a.measure}:</strong> {a.before} → {a.after} ({a.method})
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {c.measuredResults?.length ? (
            <>
              <h2 className={`mt-10 ${H2}`}>Measured results</h2>
              <ul className="mt-3 space-y-2">
                {c.measuredResults.map((m) => (
                  <li key={m.metric}>
                    <strong className="text-ink">{m.metric}:</strong> {m.baseline} → {m.result} ({m.window})
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {c.quote ? (
            <blockquote className="mt-10 border-l-4 border-signal pl-5 text-ink">
              <p>&ldquo;{c.quote.text}&rdquo;</p>
              <footer className="mt-2 text-[0.88rem] text-ink-soft">
                {c.quote.name}, {c.quote.role}
              </footer>
            </blockquote>
          ) : null}
          <h2 className={`mt-10 ${H2}`}>Limitations</h2>
          <p className="mt-3">{c.limitations}</p>
          <h2 className={`mt-10 ${H2}`}>Next steps</h2>
          <p className="mt-3">{c.nextSteps}</p>
        </article>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
