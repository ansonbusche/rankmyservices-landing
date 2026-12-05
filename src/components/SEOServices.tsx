import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const SERVICES = [
  {
    n: "01",
    title: "Comprehensive Technical SEO Engineering",
    description:
      "A full technical audit plus advanced on-page SEO optimization, so search engines can crawl, index and understand every service page.",
  },
  {
    n: "02",
    title: "Google Business Profile Audit & Optimization Plan",
    description:
      "An audit of your Business Profile and a prioritized optimization plan for the towns and cities you serve, as part of an industry-specific local search strategy.",
  },
  {
    n: "03",
    title: "Local Citation Audit & Listing Strategy",
    description:
      "We check your existing listings for consistent business information and map out the relevant directories worth being on — the local trust signals Google and AI systems look for.",
  },
  {
    n: "04",
    title: "Monthly Search-Optimized Authority Content",
    description:
      "New pages built around your services and service areas every month, organized into a topical content architecture with semantic internal linking.",
  },
  {
    n: "05",
    title: "Conversion Pathway & User Experience Optimization",
    description:
      "We review how visitors move from search to a call or form, and fix what gets in the way, inside a strategy built for your industry and market.",
  },
  {
    n: "06",
    title: "Recurring Website Health & SEO Audits",
    description:
      "Regular audits and corrections, with a plain-English monthly report of the work done, what changed, open issues and next actions.",
  },
];

export function SEOServices() {
  return (
    <section id="seo-services" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          title="The SEO Engine: what we actually do, every month."
          description="Fulfilled through our white-label SEO partner and folded into the same monthly cycle as your GEO work — not a separate, disconnected line item."
        />

        <div className="mt-14 divide-y divide-border border-y border-border">
          {SERVICES.map((service, i) => (
            <Reveal key={service.n} delay={Math.min(i, 4) * 60}>
              <div className="group grid gap-2 py-8 sm:grid-cols-[6rem_1fr] sm:gap-8 sm:py-10 lg:grid-cols-[8rem_18rem_1fr] lg:items-baseline">
                <span className="font-display text-[2rem] font-bold leading-none text-signal/70 transition-colors group-hover:text-signal sm:text-[2.5rem]">
                  {service.n}
                </span>
                <p className="font-display text-[1.3rem] font-bold leading-tight text-ink lg:text-[1.4rem]">
                  {service.title}
                </p>
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-soft sm:col-span-2 sm:mt-2 lg:col-span-1 lg:mt-0">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
