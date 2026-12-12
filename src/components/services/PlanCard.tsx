import { CONTACT_EMAIL } from "@/lib/config";
import Link from "next/link";
import { Check } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { CtaLink } from "@/components/ui/CtaLink";
import type { PricingTier } from "@/lib/plans";
import { cn } from "@/lib/utils";

/**
 * One pricing card. Used by the service pages and the SEO & AI Search hub so
 * every plan renders the same way; features flex to fill the card so the
 * buttons line up across a row.
 */
export function PlanCard({ tier, className }: { tier: PricingTier; className?: string }) {
  const custom = !/^[0-9]/.test(tier.price);
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border bg-white p-6",
        tier.popular ? "border-2 border-signal" : "border-border",
        className
      )}
    >
      {tier.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-signal-dim px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wide text-white">
          {tier.badge ?? "Most popular"}
        </span>
      )}
      <h3 className="font-display text-[1.15rem] font-bold text-ink">{tier.name}</h3>
      {tier.sub && <p className="mt-1 text-[0.8rem] text-ink-soft">{tier.sub}</p>}
      {tier.goal && (
        <p className="mt-2 text-[0.82rem] font-semibold text-signal-dim">{tier.goal}</p>
      )}

      <ul className="mt-4 flex flex-1 flex-col gap-2">
        {tier.features.map((f) => (
          <li key={f} className="flex gap-2 text-[0.85rem] leading-snug text-ink-soft">
            <Check className="mt-0.5 size-3.5 shrink-0 text-signal-dim" strokeWidth={3} />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t border-border pt-4">
        <p className="font-display text-[1.7rem] font-bold text-ink">
          {custom ? tier.price : `$${tier.price}`}{" "}
          {!custom && (
            <span className="font-sans text-[0.8rem] font-normal text-ink-soft">/{tier.per}</span>
          )}
        </p>
        {tier.setupFee && (
          <p className="mt-1 text-[0.76rem] font-semibold text-signal-dim">{tier.setupFee}</p>
        )}
      </div>

      {tier.stripeUrl ? (
        <>
        <LinkButton
          href={tier.stripeUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          className="mt-4 w-full"
        >
          Purchase
        </LinkButton>
        <p className="mt-2 text-center text-[0.74rem] leading-snug text-ink-soft">
          Billed every month until you cancel with 30 days&rsquo; written notice to {CONTACT_EMAIL}. By purchasing you agree to our{" "}
          <Link href="/service-terms" className="underline underline-offset-2">
            Service Terms
          </Link>
          .
        </p>
        </>
      ) : (
        <CtaLink
          event="hero_cta_clicked"
          href={tier.ctaHref ?? "#book"}
          variant="primary"
          className="mt-4 w-full"
        >
          {tier.ctaLabel ?? "Get Started"}
        </CtaLink>
      )}
      {tier.ctaNote && (
        <p className="mt-2 text-center text-[0.76rem] text-ink-soft">{tier.ctaNote}</p>
      )}
    </div>
  );
}
