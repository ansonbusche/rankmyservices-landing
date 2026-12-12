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
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/faq-data";
import { SERVICES } from "@/lib/servicesData";
import { JsonLd, graph, serviceListSchema, webPageSchema } from "@/lib/schema";

// Contextual branding from the Day 0 plan: the .io domain in the title, the verified
// American Fork base in the description (the title leaves "American Fork" to /american-fork,
// so the two pages don't compete for the same searches).
const HOME_TITLE = "RankMyServices.io: SEO, GEO & AI Search Agency";
const HOME_DESCRIPTION =
  "SEO, GEO and AI search agency in American Fork, Utah. We help businesses rank higher in Google and get recommended by ChatGPT, Gemini and Perplexity.";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  absoluteTitle: true,
});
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
            name: HOME_TITLE,
            description: HOME_DESCRIPTION,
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
