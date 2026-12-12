import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { FAQ } from "@/components/FAQ";
import { faqSchema } from "@/lib/faq-data";
import { BookingCTA } from "@/components/BookingCTA";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph } from "@/lib/schema";

const title = "FAQ: SEO & GEO Questions Answered";
const description =
  "Straight answers about SEO, GEO, and AI search visibility: what GEO is, how it differs from SEO, what it costs, how long it takes, and what we need from you.";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title,
  description,
});

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={graph(breadcrumbSchema([{ name: "FAQ", path: "/faq" }]))} />
      <Navbar light />
      <main id="main" className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
        <div className="container-page max-w-3xl">
          <h1 className="font-display text-[2.2rem] font-bold tracking-tight text-ink sm:text-[2.8rem]">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
            Straight answers on how SEO and GEO work together, what we
            actually do each month, and what you can expect.
          </p>
        </div>
        <FAQ />
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
