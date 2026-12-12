import { CtaLink } from "@/components/ui/CtaLink";
import { LinkButton } from "@/components/ui/Button";
import { VideoPanel } from "@/components/VideoPanel";
import { Reveal } from "@/components/ui/Reveal";
import { CalendarDays, Phone, Star } from "lucide-react";
import { MEETING_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/config";
import { GOOGLE_RATING } from "@/lib/reviews";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-night pb-24 pt-40 sm:pb-32 sm:pt-48"
    >
      {/* Signature motion: one beacon sweep, the page's only rotating element */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="hero-grid" />
        <div className="beacon-sweep opacity-35" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_18%_0%,rgba(255,77,46,0.16),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,var(--color-night)_100%)]" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 glass-dark rounded-full px-3.5 py-1.5 text-[0.78rem] font-semibold tracking-tight text-cream-on-dark-soft">
              <span className="size-1.5 animate-pulse-slow rounded-full bg-signal" />
              SEO and GEO for Google and AI search
            </span>
          </Reveal>

          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-cream-on-dark sm:text-[3.6rem] lg:text-[4rem]">
              When customers Google you or ask ChatGPT{" "}
              <span className="text-ember font-bold">who to hire</span>, does
              your business show up?
          </h1>

          <p className="mt-6 max-w-xl text-[1.1rem] leading-relaxed text-cream-on-dark-soft">
              Rank My Services is an SEO and AI search agency for established
              service businesses. We help you rank in Google and get
              recommended by ChatGPT, Claude, Gemini, and Perplexity.
          </p>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <CtaLink event="hero_cta_clicked" variant="primary" className="w-full sm:w-auto">
                Get Started
              </CtaLink>
              <LinkButton
                href="#video"
                variant="outline-on-dark"
                showArrow={false}
                className="w-full sm:w-auto"
              >
                ▶ Watch the overview
              </LinkButton>
            </div>
            <a
              href={`tel:${PHONE_E164}`}
              className="mt-4 inline-flex items-center gap-2 text-[0.88rem] text-cream-on-dark-soft transition-colors hover:text-cream-on-dark"
            >
              <Phone className="size-3.5" />
              Call or text: {PHONE_DISPLAY}
            </a>
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener"
              className="mt-2 flex items-center gap-2 text-[0.88rem] text-cream-on-dark-soft transition-colors hover:text-cream-on-dark"
            >
              <CalendarDays className="size-3.5" aria-hidden="true" />
              Book a Google Meet call
            </a>
            <a
              href="#reviews"
              className="mt-5 flex w-fit items-center gap-2 rounded-full border border-border-on-dark px-3.5 py-2 text-[0.85rem] text-cream-on-dark transition-colors hover:border-cream-on-dark-soft"
            >
              <span className="flex" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-3.5 fill-signal text-signal" />
                ))}
              </span>
              Rated {GOOGLE_RATING.value} from {GOOGLE_RATING.count} Google reviews
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:pl-4">
          <div id="video">
            <VideoPanel />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
