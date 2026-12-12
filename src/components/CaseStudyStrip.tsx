import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/lib/servicesData";
import { cn } from "@/lib/utils";

// Real, owner-confirmed case study sheets from public/case-studies, shown as
// images (not only behind a click) so visitors and crawlers can see the proof.
// Client names are withheld on the sheets themselves; nothing here adds to them.
export function CaseStudyStrip({
  ids,
  title = "Results from partner-run campaigns",
  description = "Reported results from campaigns run by our white-label fulfilment partner in other U.S. markets, shared with permission. Client names are withheld; results vary by market and account, and past performance doesn't guarantee future results.",
  dark = false,
  headingLevel = "h2",
  className,
}: {
  ids: string[];
  title?: string;
  description?: string;
  dark?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const studies = caseStudies(...ids);
  if (!studies.length) return null;
  const H = headingLevel;
  return (
    <div className={className}>
      {headingLevel === "h2" ? (
        <SectionHeading title={title} description={description} dark={dark} />
      ) : (
        <>
          <H className={cn("font-display text-[1.45rem] font-bold tracking-tight", dark ? "text-cream-on-dark" : "text-ink")}>
            {title}
          </H>
          <p className={cn("mt-2 max-w-2xl text-[0.92rem] leading-relaxed", dark ? "text-cream-on-dark-soft" : "text-ink-soft")}>
            {description}
          </p>
        </>
      )}
      <div
        className={cn(
          "mt-8 grid gap-5",
          studies.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
        )}
      >
        {studies.map((s, i) => (
          <Reveal key={s.image} delay={i * 80}>
            <figure
              className={cn(
                "flex h-full flex-col overflow-hidden rounded-2xl border",
                dark ? "border-border-on-dark bg-night-soft" : "border-border bg-white"
              )}
            >
              <a
                href={s.image}
                target="_blank"
                rel="noopener"
                aria-label={`Open the full ${s.title} ${s.kicker} sheet (image)`}
                className="relative block aspect-[4/3] overflow-hidden bg-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <Image
                  src={s.image}
                  alt={`${s.title} ${s.kicker.toLowerCase()} sheet: ${s.statValue} ${s.statLabel.toLowerCase()}`}
                  width={1128}
                  height={1400}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </a>
              <figcaption className="flex flex-1 flex-col p-5">
                <span className={cn("font-mono text-[0.7rem] uppercase tracking-[0.14em]", dark ? "text-cream-on-dark-soft" : "text-ink-soft")}>
                  {s.industry}
                </span>
                <span className={cn("mt-2 font-display text-[1.15rem] font-bold leading-snug", dark ? "text-cream-on-dark" : "text-ink")}>
                  {s.statValue} {s.statDirection === "Increase" && !/increase/i.test(s.statLabel) ? "increase in " : ""}
                  {s.statLabel.charAt(0).toLowerCase() + s.statLabel.slice(1)}
                </span>
                <Link
                  href={`/services/${s.serviceSlug}`}
                  className={cn("mt-auto inline-flex items-center gap-1 pt-4 text-[0.88rem] font-semibold hover:underline", dark ? "text-signal" : "text-signal-dim")}
                >
                  {s.serviceLabel} service <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
