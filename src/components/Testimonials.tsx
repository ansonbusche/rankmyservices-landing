import { ShieldCheck } from "lucide-react";
import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { BRAND_NAME } from "@/lib/config";

// Homepage proof: real, owner-confirmed case study sheets (one per service
// line). No ratings or reviews are shown until real ones exist.
export function Testimonials() {
  return (
    <section className="border-t border-night-soft bg-night py-24 sm:py-32">
      <div className="container-page">
        <CaseStudyStrip
          dark
          ids={["commercial-hvac-seo", "landscaping-geo", "tree-lawn-care-paid-search"]}
          title="Proof from live campaigns, not promises."
          description="Measured results from real client campaigns across SEO, AI search and paid search. Client names are withheld; results vary by market and account, and past performance doesn't guarantee future results."
        />

        <Reveal delay={200}>
          <div className="mt-10 flex max-w-2xl items-start gap-3 rounded-xl glass-dark p-5">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-signal" />
            <p className="text-[0.92rem] leading-relaxed text-cream-on-dark-soft">
              The GEO team behind {BRAND_NAME} has already helped businesses
              across web design, SEO, and healthcare marketing grow &mdash;
              before we opened it up to home service companies.
            </p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mx-auto mt-12 flex flex-col items-center gap-4 text-center">
            <p className="text-[1.05rem] font-medium leading-snug text-cream-on-dark">
              Every service page has the full set of case studies.
            </p>
            <CtaLink event="audit_cta_clicked" variant="outline-on-dark">
              Book Your AI Visibility Call
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
