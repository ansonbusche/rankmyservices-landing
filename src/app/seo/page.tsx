import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SEOHero } from "@/components/SEOHero";
import { SEOvsGEO } from "@/components/SEOvsGEO";
import { SEOServices } from "@/components/SEOServices";
import { IndustryExamples } from "@/components/IndustryExamples";
import { AuditSection } from "@/components/AuditSection";
import { FAQ } from "@/components/FAQ";
import { BookingCTA } from "@/components/BookingCTA";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { faqSchema } from "@/lib/faq-data";

const title = "SEO Services for Google and AI Answers";
const description =
  "Full-service SEO — technical, on-page, local SEO, Google Business Profile, content, and citations — layered with GEO so you show up in Google results and AI answers.";

export const metadata: Metadata = pageMetadata({
  path: "/seo",
  title,
  description,
});

export default function SEOPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/seo", name: title, description }),
          breadcrumbSchema([{ name: "SEO Services", path: "/seo" }])
        )}
      />
      <JsonLd data={faqSchema} />
      <Navbar />
      <main id="main" className="flex-1">
        <SEOHero />
        <SEOvsGEO />
        <SEOServices />
        <IndustryExamples />
        <AuditSection />
        <FAQ />
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["commercial-hvac-seo", "roofing-seo", "hvac-air-quality-seo"]} />
          </div>
        </section>
        <BookingCTA />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
