// FAQs for the individual service pages (/services/seo, /geo, /google-ads,
// /meta-ads). Same rule as qa.ts: every answer restates facts already
// published on the site (plans.ts, servicesData.ts, the homepage FAQ) or
// describes how we work. Prices and plan contents are read from the plan data,
// so the visible FAQ, the FAQPage schema and the pricing cards cannot disagree.
// Contract terms come from /service-terms (owner policies, 2026-12-11).
// Not claimed here (needs owner facts first): whether ad spend is billed through us.

import {
  GEO_PLAN,
  GEO_PRICE,
  NO_GUARANTEE,
  SEO_NATIONAL_NOTE,
  SEO_PLANS,
  STACK_PRICES,
  fmtUsd,
  type PricingTier,
} from "@/lib/plans";
import type { QA } from "@/lib/qa";
import { LIBRARY_BY_PAGE, libraryQa } from "@/lib/faq-library";

const TIMELINE =
  "Early movement typically shows in 3–6 months, with most campaigns reaching full maturity in 6–12 months as content and authority compound. We won't promise a faster timeline just to close the call.";

const STACKS = `SEO and GEO + AEO together as a Full Search Stack are ${fmtUsd(STACK_PRICES.local)}, ${fmtUsd(STACK_PRICES.regional)} or ${fmtUsd(STACK_PRICES.metro)}/month, with the shared foundation billed once.`;

const list = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** Plan features are Title Case; read them mid-sentence in lower case, keeping acronyms (GEO, AI, A/B). */
const lc = (s: string) =>
  s
    .split(" ")
    .map((w) => (/[A-Z].*[A-Z]/.test(w) || /^[A-Z]$/.test(w) ? w : w.toLowerCase()))
    .join(" ");

/** "Basic $792/month (+ $600 one-time setup fee)" for each ads tier. */
function adsPrices(tiers: PricingTier[]) {
  return list(
    tiers.map((t) => {
      const setup = t.setupFee?.replace(/^\+\s*/, "").replace(" one-time setup fee", "");
      return `${t.name} $${t.price}/month${setup ? ` plus a ${setup} one-time setup fee` : ""}`;
    })
  );
}

/** "Basic suits ad spend up to $1,500/mo" for each ads tier. */
function adsFit(tiers: PricingTier[]) {
  return list(tiers.map((t) => `${t.name} ${lc((t.sub ?? "").replace(/^Best for /, "suits "))}`));
}

function seoFaqs(): QA[] {
  const [local, regional, metro] = SEO_PLANS;
  return [
    {
      q: "How much does SEO cost?",
      a: `${local.name} is $${local.price}/month, ${regional.name} $${regional.price}/month and ${metro.name} $${metro.price}/month. ${SEO_NATIONAL_NOTE}`,
    },
    {
      q: "What's the difference between the three SEO plans?",
      a: `Every plan gets the same technical, on-page and local search foundation. They differ by market scope and monthly content: ${local.name} covers your primary local market with 1 new content page a month, ${regional.name} several local markets with 2, and ${metro.name} competitive metro markets with 3.`,
    },
    {
      q: "How long does SEO take to work?",
      a: TIMELINE,
    },
    {
      q: "Do you guarantee first-page rankings?",
      a: `No. ${NO_GUARANTEE}`,
    },
    {
      q: "Is Google Business Profile work included?",
      a: "Yes. Every SEO plan includes a local citation audit and opportunity research and Google Business Profile recommendations, alongside monthly website optimization and a monthly progress report.",
    },
    {
      q: "Can I add AI search (GEO) later?",
      a: `Yes. GEO + AEO is ${fmtUsd(GEO_PRICE)}/month on its own. ${STACKS}`,
    },
    {
      q: "What do you need from us to get started?",
      a: "Website access and sign-off on new content before it publishes. We work with the photos and video you already have.",
    },
  ];
}

function geoFaqs(): QA[] {
  return [
    {
      q: "How much does GEO + AEO cost?",
      a: `${GEO_PLAN.name} is ${fmtUsd(GEO_PRICE)}/month. ${STACKS}`,
    },
    {
      q: "What do you do each month?",
      a: `The plan covers ${list(GEO_PLAN.features.map(lc))}.`,
    },
    {
      q: "Which AI platforms do you optimize for?",
      a: "ChatGPT, Claude, Gemini, Perplexity, and Google AI Overviews, alongside regular Google search. We improve what those systems can read and trust on your website; we don't control what any of them answer, so mentions and citations aren't guaranteed.",
    },
    {
      q: "Can you guarantee ChatGPT will recommend us?",
      a: "No, and anyone who promises that should raise a flag. AI answers shift by prompt, platform, and personalization. We optimize what's actually within our control and track visibility over time.",
    },
    {
      q: "Are you paying ChatGPT to list us?",
      a: "No. This isn't paid placement. We build the authority and content signals AI systems draw on when they research your business.",
    },
    {
      q: "How quickly does GEO work?",
      a: TIMELINE,
    },
    {
      q: "Do I need SEO as well?",
      a: "Not necessarily. If you already run solid SEO, we can focus purely on GEO. If you're starting from zero on both, we build the full program. Most clients run both because the two compound over time.",
    },
  ];
}

function adsFaqs(platform: "Google Ads" | "Meta Ads", tiers: PricingTier[], budgetNote?: string): QA[] {
  // Only features every tier lists, so "on every plan" stays true.
  const included = (tiers[0]?.features ?? []).filter((f) => tiers.every((t) => t.features.includes(f)));
  const isMeta = platform === "Meta Ads";
  return [
    {
      q: `How much does ${platform} management cost?`,
      a: `${adsPrices(tiers)}.`,
    },
    {
      q: "Which plan fits my ad budget?",
      a: `Plans are sized to your monthly ad spend: ${adsFit(tiers)}.${budgetNote ? ` ${budgetNote}` : ""}`,
    },
    {
      q: isMeta ? "Do you create the ads?" : "Do you write the ads?",
      a: isMeta
        ? `Yes. Copywriting is included on every plan, with ${list(
            tiers.map((t, i) => {
              const n = (t.features.find((f) => /creatives/i.test(f)) ?? "").match(/\d+/)?.[0] ?? "";
              return i === 0 ? `up to ${n} new creatives a month on ${t.name}` : `${n} on ${t.name}`;
            })
          )}, plus A/B testing of copy.`
        : "Yes. Copywriting is included on every plan, and every plan includes A/B testing of copy, offer creation and conversion optimization.",
    },
    {
      q: "What's included on every plan?",
      a: `Every plan includes ${list(included.map((f) => lc(f.replace(/ Included$/i, ""))))}.`,
    },
    {
      q: "How often do you optimize and report?",
      a: "Campaigns are optimized weekly, and you get a report every month.",
    },
  ];
}

/** Same answer on every service page; the detail lives on /service-terms. */
export const AGREEMENT_QA: QA & { link: { label: string; href: string } } = {
  q: "Is there a contract, and how do I cancel?",
  a: "It depends on your agreement. We offer month-to-month agreements and six-month commitments, and the one that applies to you is set out in your service agreement before work begins. Month-to-month clients cancel with at least 30 days' written notice before the next renewal.",
  link: { label: "Service terms, cancellation and refund policy", href: "/service-terms" },
};

export function serviceFaqs(slug: string, tiers: PricingTier[], pricingNote?: string): QA[] {
  const picks = libraryQa(...((LIBRARY_BY_PAGE as Record<string, readonly number[]>)[slug] ?? []));
  return [...baseServiceFaqs(slug, tiers, pricingNote), ...picks, AGREEMENT_QA];
}

function baseServiceFaqs(slug: string, tiers: PricingTier[], pricingNote?: string): QA[] {
  switch (slug) {
    case "seo":
      return seoFaqs();
    case "geo":
      return geoFaqs();
    case "google-ads":
      return adsFaqs("Google Ads", tiers, pricingNote);
    case "meta-ads":
      return adsFaqs("Meta Ads", tiers, pricingNote);
    default:
      return [];
  }
}
