import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { StatsRow } from "@/components/StatsRow";
import { SearchShift } from "@/components/SearchShift";
import { SEOvsGEO } from "@/components/SEOvsGEO";
import { VisibilityProblem } from "@/components/VisibilityProblem";
import { HowGEOWorks } from "@/components/HowGEOWorks";
import { GEOServices } from "@/components/GEOServices";
import { PriceStrip } from "@/components/PriceStrip";
import { AuditSection } from "@/components/AuditSection";
import { IndustryExamples } from "@/components/IndustryExamples";
import { Testimonials } from "@/components/Testimonials";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ROICalculator } from "@/components/ROICalculator";
import { FitSection } from "@/components/FitSection";
import { Process } from "@/components/Process";
import { FAQ } from "@/components/FAQ";
import type { Metadata } from "next";
import { faqSchema } from "@/lib/faq-data";
import { SERVICES } from "@/lib/servicesData";
import { JsonLd, graph, serviceListSchema, webPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};
import { BookingCTA } from "@/components/BookingCTA";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: "/",
            name: "SEO & GEO Services: Rank Higher, Get Cited by AI",
            description:
              "SEO and GEO for established businesses: rank higher in Google and get recommended by ChatGPT, Claude, Gemini, and Perplexity.",
          }),
          serviceListSchema(SERVICES)
        )}
      />
      <JsonLd data={faqSchema} />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <MarqueeStrip />
        <ReviewsSection />
        <PriceStrip />
        <StatsRow />
        <SearchShift />
        <SEOvsGEO />
        <VisibilityProblem />
        <HowGEOWorks />
        <GEOServices />
        <AuditSection />
        <IndustryExamples />
        <Testimonials />
        <ROICalculator />
        <FitSection />
        <Process />
        <FAQ />
        <BookingCTA />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
