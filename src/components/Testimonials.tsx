import { ShieldCheck } from "lucide-react";
import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { GoogleReviews } from "@/components/GoogleReviews";
import { BRAND_NAME } from "@/lib/config";

// Homepage proof: real Google reviews (src/lib/reviews.ts), then real,
// owner-confirmed case study sheets (one per service line).
export function Testimonials() {
  return (
    <section className="border-t border-night-soft bg-night py-24 sm:py-32">
      <div className="container-page">
        <GoogleReviews />

        <CaseStudyStrip
          className="mt-20"
          dark
          ids={["commercial-hvac-seo", "landscaping-geo", "tree-lawn-care-paid-search"]}
          title="Results from partner-run campaigns"
          description="Reported results across SEO, AI search and paid search from campaigns run by our white-label fulfilment partner, shared with permission. Client names are withheld; results vary by market and account, and past performance doesn't guarantee future results."
        />

        <Reveal delay={200}>
          <div className="mt-10 flex max-w-2xl items-start gap-3 rounded-xl glass-dark p-5">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-signal" />
            <p className="text-[0.92rem] leading-relaxed text-cream-on-dark-soft">
              {BRAND_NAME} designs, builds and optimizes websites and runs SEO, GEO
              and AEO using its own research and optimization system. Some SEO work is carried out
              with a white-label fulfilment partner. Each
              month we re-check your competitors, measure what changed and plan the
              next round of improvements.
            </p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mx-auto mt-12 flex flex-col items-center gap-4 text-center">
            <p className="text-[1.05rem] font-medium leading-snug text-cream-on-dark">
              Every service page has the full set of case studies.
            </p>
            <CtaLink event="audit_cta_clicked" variant="outline-on-dark">
              Get Started
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
