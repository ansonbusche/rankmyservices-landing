import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { FAQ } from "@/components/FAQ";
import { FAQS } from "@/lib/faq-data";
import { COVERED_ELSEWHERE, FAQ_LIBRARY } from "@/lib/faq-library";
import { QaList } from "@/components/services/QaList";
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

// The library questions the homepage FAQ does not already answer.
const LIBRARY = FAQ_LIBRARY.filter((f) => !COVERED_ELSEWHERE.includes(f.id));
const BASICS = LIBRARY.filter((f) => f.group === "basics");
const OBJECTIONS = LIBRARY.filter((f) => f.group === "objections");

// One FAQPage node covering every question visible on this page.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...FAQS, ...LIBRARY].map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const h2 = "mb-8 font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]";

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
        <section className="border-t border-border py-20 sm:py-24">
          <div className="container-page max-w-3xl">
            <h2 className={h2}>SEO, GEO and AEO: how does it work?</h2>
            <QaList items={BASICS} id="basics" />
          </div>
        </section>
        <section className="border-t border-border py-20 sm:py-24">
          <div className="container-page max-w-3xl">
            <h2 className={h2}>Is this worth it for my business?</h2>
            <QaList items={OBJECTIONS} id="objections" />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
