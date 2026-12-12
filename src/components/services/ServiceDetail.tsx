import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyRail } from "@/components/services/CaseStudyRail";
import { PlanCard } from "@/components/services/PlanCard";
import { FoundationNote } from "@/components/services/FoundationNote";
import type { ServiceCategory } from "@/lib/servicesData";
import { CONTACT_EMAIL } from "@/lib/config";

export function ServiceDetail({ service }: { service: ServiceCategory }) {
  // A lone plan is centred rather than left-aligned beside an empty column.
  const single = service.tiers.length === 1;

  return (
    <>
      <section className="border-b border-night-soft bg-night pb-14 pt-14 sm:pt-16">
        <div className="container-page">
          <Link
            href={service.hubLink ? "/services/search-optimization" : "/services"}
            className="mb-6 inline-flex items-center gap-2 text-[0.88rem] font-medium text-cream-on-dark-soft hover:text-cream-on-dark"
          >
            <ArrowLeft className="size-4" />
            {service.hubLink ? "SEO & AI Search" : "All services"}
          </Link>

          <Reveal>
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-signal sm:text-[0.72rem]">
              {service.label}
            </span>
            <h1 className="mt-3 font-display text-[2.1rem] font-bold leading-[1.06] tracking-tight text-cream-on-dark sm:text-[2.9rem]">
              {service.name} <span className="text-signal">{service.accent}</span>
            </h1>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-cream-on-dark-soft">
              {service.description}
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {service.highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-2 text-[0.82rem] text-cream-on-dark"
                >
                  <Check className="size-3.5 text-signal" strokeWidth={3} />
                  {h}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-night-soft bg-night-soft py-12">
        <div className="container-page">
          <div className="mb-6 max-w-2xl">
            <h2 className="font-display text-[1.4rem] font-bold text-cream-on-dark sm:text-[1.7rem]">
              Real-world results
            </h2>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-cream-on-dark-soft">
              Reported performance from {service.label} campaigns run by our white-label fulfilment partner in other U.S. markets, shared with permission. Results
              vary by account, audience and industry, and past performance
              doesn&rsquo;t guarantee future results.
            </p>
          </div>
        </div>

        <CaseStudyRail studies={service.caseStudies} />
      </section>

      <section className="border-b border-border bg-paper py-20 sm:py-24">
        <div className="container-page">
          <div className={`mb-10 max-w-2xl ${single ? "mx-auto text-center" : ""}`}>
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-signal-dim">
              Pricing &amp; coverage
            </span>
            <h2 className="mt-3 font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
              Straightforward plans, no surprises.
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
              {service.tiers.length === 1 ? `The ${service.label} plan and what it covers.` : `Current ${service.label} plans and what each one covers.`}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-5 ${
              single
                ? "mx-auto max-w-md"
                : service.tiers.length >= 4
                  ? "sm:grid-cols-2 xl:grid-cols-4"
                  : "sm:grid-cols-3"
            }`}
          >
            {service.tiers.map((tier) => (
              <PlanCard key={tier.name} tier={tier} />
            ))}
          </div>

          {service.scopeNote && (
            <p
              className={`mt-6 rounded-xl glass px-5 py-4 text-[0.88rem] leading-relaxed text-ink-soft ${
                single ? "mx-auto max-w-md" : "max-w-3xl"
              }`}
            >
              <strong className="font-semibold text-ink">Scope: </strong>
              {service.scopeNote}
            </p>
          )}

          {service.hubLink && (
            <p className={`mt-4 text-[0.92rem] text-ink-soft ${single ? "mx-auto max-w-md text-center" : ""}`}>
              Want SEO and GEO + AEO together?{" "}
              <Link
                href="/services/search-optimization#full-stack"
                className="font-semibold text-signal-dim underline underline-offset-2"
              >
                Compare the Full Search Stack
              </Link>
              : one shared foundation, billed once.
            </p>
          )}

          {service.pricingNote && (
            <p className="mt-6 text-[0.86rem] text-ink-soft">
              {service.pricingNote.replace(`${CONTACT_EMAIL}.`, "")}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-signal-dim underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          )}
        </div>
      </section>

      {service.deliverables && (
        <section className="border-b border-border bg-paper-alt py-20 sm:py-24">
          <div className="container-page">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                {service.deliverables.heading}
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                {service.deliverables.intro}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {service.deliverables.sections.map((section) => (
                <div
                  key={section.title}
                  className="flex flex-col rounded-2xl glass p-6"
                >
                  <h3 className="font-display text-[1.15rem] font-bold text-ink">
                    {section.title}
                  </h3>
                  {section.intro && (
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                      {section.intro}
                    </p>
                  )}
                  <ul className="mt-4 flex flex-col gap-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-2 text-[0.86rem] leading-snug text-ink-soft">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-signal-dim" strokeWidth={3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {service.deliverables.footnote && (
              <FoundationNote>{service.deliverables.footnote}</FoundationNote>
            )}
          </div>
        </section>
      )}
    </>
  );
}
