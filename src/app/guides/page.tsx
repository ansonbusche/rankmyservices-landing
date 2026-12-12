import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { GUIDES } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";
import { JsonLd, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const PATH = "/guides";
const title = "SEO, GEO & AI Search Guides for Businesses";
const description =
  "Plain-English guides to SEO, GEO and AEO for service businesses: what it costs, how to get recommended by ChatGPT, and how to choose an agency.";

export const metadata: Metadata = pageMetadata({ path: PATH, title, description });

export default function GuidesIndex() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: PATH, name: title, description, type: "CollectionPage" }),
          {
            "@type": "ItemList",
            "@id": `${SITE_URL}${PATH}#list`,
            itemListElement: GUIDES.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}/guides/${g.slug}`,
              name: g.h1,
            })),
          },
          breadcrumbSchema([{ name: "Guides", path: PATH }])
        )}
      />
      <Navbar light />
      <main id="main" className="flex-1 pt-[72px]">
        <section className="border-b border-border bg-paper-alt pb-12 pt-14 sm:pt-16">
          <div className="container-page max-w-3xl">
            <h1 className="font-display text-[2.2rem] font-bold leading-[1.06] tracking-tight text-ink sm:text-[3rem]">
              Guides to SEO, GEO and AI search
            </h1>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">
              Straight answers to the questions service business owners ask us most: what search optimization costs,
              how AI assistants such as ChatGPT choose which businesses to mention, and how to hire well.
            </p>
          </div>
        </section>
        <section className="bg-paper py-14 sm:py-16">
          <div className="container-page grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
            {GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group flex flex-col rounded-2xl glass p-6 transition-colors hover:border-signal-dim focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <h2 className="font-display text-[1.25rem] font-bold text-ink">{g.label}</h2>
                <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-ink-soft">{g.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-signal-dim">
                  Read the guide <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["commercial-hvac-seo", "roofing-geo", "tree-lawn-care-paid-search"]} />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
