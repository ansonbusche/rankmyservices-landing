import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { ServiceTabs } from "@/components/services/ServiceTabs";
import { BookingCTA } from "@/components/BookingCTA";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { SERVICES } from "@/lib/servicesData";
import { pageMetadata } from "@/lib/seo";
import {
  JsonLd,
  breadcrumbSchema,
  graph,
  serviceListSchema,
  webPageSchema,
} from "@/lib/schema";

const title = "SEO, GEO, Google Ads & Meta Ads Services";
const description =
  "Compare our monthly SEO, GEO, Google Ads, and Meta Ads plans. SEO from $858/mo, GEO at $985/mo — the work that ranks you in Google and gets you recommended by AI.";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title,
  description,
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/services", name: title, description, type: "CollectionPage" }),
          serviceListSchema(SERVICES),
          breadcrumbSchema([{ name: "Services", path: "/services" }])
        )}
      />
      <Navbar hub />
      <main id="main" className="flex-1 bg-paper pt-[72px]">
        <ServiceTabs />

        <section className="border-b border-night-soft bg-night pb-14 pt-14 sm:pt-16">
          <div className="container-page max-w-3xl">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal sm:text-[0.72rem]">
              Our services
            </span>
            <h1 className="mt-3 font-display text-[2.2rem] font-bold tracking-tight text-cream-on-dark sm:text-[2.8rem]">
              What we do, every month
            </h1>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-cream-on-dark-soft">
              One monthly cycle covering both sides of search: the SEO work
              that ranks you in Google, and the GEO work that gets you
              recommended by AI.
            </p>
          </div>
        </section>

        <section className="border-b border-night-soft bg-night-soft py-14">
          <div className="container-page">
            <h2 className="sr-only">Services and plans</h2>
            <Link
              href="/services/search-optimization"
              className="mb-6 flex flex-col gap-1 rounded-2xl border border-signal bg-signal-soft-dark p-5 text-cream-on-dark transition-colors hover:bg-signal/30 sm:flex-row sm:items-center sm:justify-between"
            >
              <span>
                <span className="block font-display text-[1.2rem] font-bold">SEO &amp; AI Search</span>
                <span className="text-[0.9rem] text-cream-on-dark-soft">
                  Compare SEO, GEO + AEO and the combined Full Search Stack in one place.
                </span>
              </span>
              <span className="font-display text-[0.95rem] font-bold text-[#ff7e63]">Compare plans &rarr;</span>
            </Link>
            <ServiceGrid />
          </div>
        </section>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["commercial-hvac-seo", "roofing-geo", "roofing-paid-search"]} />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
