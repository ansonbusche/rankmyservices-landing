// Single source of truth for every SEO / GEO + AEO / Full Stack plan:
// names, prices, monthly content quotas, entitlements and checkout links.
// The hub (/services/search-optimization), /services/seo, /services/geo,
// structured data and the FAQ all read from here so they can't disagree.
//
// Checkout: only plans that already had a live Stripe Payment Link keep one.
// The Stripe products behind the SEO links still carry their old names
// (Backyard, Suburbs Takeover, Metropolitan Dominance) — rename them in Stripe.
// Stack plans have no Stripe product yet, so their buttons go to the booking
// call. Add `stripeUrl` here once a product exists and the monthly
// fulfillment workflow for that plan is in place.

export type PricingTier = {
  name: string;
  sub?: string;
  goal?: string;
  /** Badge over the card, e.g. "Recommended". */
  badge?: string;
  popular?: boolean;
  features: string[];
  /** Number as shown ("1,386"), or "Custom". */
  price: string;
  per: string;
  setupFee?: string;
  stripeUrl?: string;
  /** Button text/target when there is no Stripe link. */
  ctaLabel?: string;
  ctaHref?: string;
  /** Small line under the button. */
  ctaNote?: string;
};

export const BOOK_HREF = "#book";

const money = (n: number) => n.toLocaleString("en-US");

// ---- SEO ------------------------------------------------------------------

export const SEO_PRICES = { local: 858, regional: 1386, metro: 2231 } as const;

export const SEO_PLANS: PricingTier[] = [
  {
    name: "Local Authority",
    sub: "Primary local market",
    goal: "Goal: build search authority in your primary local market",
    features: [
      "Full applicable INJECT SEO foundation",
      "Primary market strategy",
      "1 new content page monthly",
      "Local citation audit & opportunity research",
      "Google Business Profile recommendations",
      "Monthly website optimization",
      "Monthly progress report",
    ],
    price: money(SEO_PRICES.local),
    per: "Month",
    stripeUrl: "https://buy.stripe.com/aFa8wObmJcSB2Tn7JB63K01",
  },
  {
    name: "Regional Growth",
    sub: "Multiple local markets",
    goal: "Goal: grow visibility across several local markets",
    features: [
      "Everything in Local Authority",
      "Expanded market strategy",
      "2 new content pages monthly (total)",
      "Expanded competitor research",
      "Service-area content strategy",
      "Authority opportunity research",
      "Expanded monthly optimization",
    ],
    price: money(SEO_PRICES.regional),
    per: "Month",
    stripeUrl: "https://buy.stripe.com/fZudR8eyV3i11Pj7JB63K02",
  },
  {
    name: "Market Authority",
    sub: "Competitive metropolitan markets",
    goal: "Goal: compete for search visibility in metro markets",
    features: [
      "Everything in Regional Growth",
      "Advanced competitive strategy",
      "3 new content pages monthly (total)",
      "Expanded content architecture",
      "Multi-market optimization",
      "Priority technical improvements",
      "Advanced monthly strategy review",
    ],
    price: money(SEO_PRICES.metro),
    per: "Month",
    stripeUrl: "https://buy.stripe.com/dRmdR8gH3cSB1PjbZR63K03",
  },
];

export const SEO_NATIONAL_NOTE =
  "National & multi-state SEO is a custom engagement, scoped and quoted on a call.";

// ---- GEO + AEO ------------------------------------------------------------

export const GEO_PRICE = 985;

export const GEO_PLAN: PricingTier = {
  name: "AI Search Authority",
  sub: "Full-Service GEO + AEO",
  goal: "Goal: make your business easier for AI to discover, understand and reference",
  features: [
    "GEO & AEO website audit",
    "Conversational query research",
    "Brand entity & factual consistency",
    "Answer-first content engineering",
    "AI citation opportunity research",
    "Schema & crawler optimization",
    "1 new authority content page monthly",
    "Monthly content refinement & progress report",
  ],
  price: money(GEO_PRICE),
  per: "Month",
  stripeUrl: "https://buy.stripe.com/aFadR862p7yhgKde7Z63K00",
};

// ---- Full Search Stack (SEO + GEO + AEO) ----------------------------------

export const STACK_PRICES = { local: 1497, regional: 1897, metro: 2697 } as const;

const STACK_BASE = [
  "Full applicable INJECT foundation",
  "Integrated market growth strategy",
  "Monthly optimization & reporting",
];

export const STACK_PLANS: PricingTier[] = [
  {
    name: "Local Stack",
    sub: "Integrated SEO + GEO + AEO",
    features: ["2 new content pages monthly", ...STACK_BASE],
    price: money(STACK_PRICES.local),
    per: "Month",
    ctaLabel: "Choose plan",
    ctaHref: BOOK_HREF,
    ctaNote: "Starts with a short onboarding call.",
  },
  {
    name: "Regional Stack",
    sub: "Integrated SEO + GEO + AEO",
    badge: "Recommended",
    popular: true,
    features: ["3 new content pages monthly", ...STACK_BASE],
    price: money(STACK_PRICES.regional),
    per: "Month",
    ctaLabel: "Choose plan",
    ctaHref: BOOK_HREF,
    ctaNote: "Starts with a short onboarding call.",
  },
  {
    name: "Market Stack",
    sub: "Integrated SEO + GEO + AEO",
    features: ["4 new content pages monthly", ...STACK_BASE],
    price: money(STACK_PRICES.metro),
    per: "Month",
    ctaLabel: "Choose plan",
    ctaHref: BOOK_HREF,
    ctaNote: "Starts with a short onboarding call.",
  },
];

/** What every stack includes (shown once under the stack cards). */
export const STACK_INCLUDES = [
  "Complete advanced SEO and GEO/AEO optimization",
  "Industry-specific local search and competitor research",
  "Brand entity, evidence-backed answers and citation opportunity strategy",
  "Semantic architecture, structured data and crawler accessibility",
  "Website performance, conversion and technical QA",
  "Ongoing content refinement and audit-driven website improvements",
  "Monthly optimization report and dedicated client support",
];

/** The flagship stack as cross-sold beside the GEO + AEO plan. */
export const FLAGSHIP_STACK: PricingTier = {
  name: "Full Search Authority Stack",
  sub: "Regional campaign · SEO + GEO + AEO",
  badge: "Recommended",
  popular: true,
  features: [
    ...STACK_INCLUDES.slice(0, 5),
    "3 new search- and AI-optimized content pages monthly (total)",
    ...STACK_INCLUDES.slice(5),
  ],
  price: money(STACK_PRICES.regional),
  per: "Month",
  ctaLabel: "Get the Full Stack",
  ctaHref: "/services/search-optimization#full-stack",
};

// ---- Comparison -----------------------------------------------------------

export type ScopeRow = {
  scope: string;
  seo: number | null;
  geo: number;
  stack: number | null;
};

export const SCOPE_ROWS: ScopeRow[] = [
  { scope: "Local", seo: SEO_PRICES.local, geo: GEO_PRICE, stack: STACK_PRICES.local },
  { scope: "Regional", seo: SEO_PRICES.regional, geo: GEO_PRICE, stack: STACK_PRICES.regional },
  { scope: "Metro", seo: SEO_PRICES.metro, geo: GEO_PRICE, stack: STACK_PRICES.metro },
  { scope: "National & multi-state", seo: null, geo: GEO_PRICE, stack: null },
];

export function savings(row: ScopeRow) {
  if (row.seo === null || row.stack === null) return null;
  const separate = row.seo + row.geo;
  const save = separate - row.stack;
  return { separate, save, pct: Math.round((save / separate) * 100) };
}

export const fmtUsd = (n: number) => `$${money(n)}`;

// ---- Shared SEO foundation (detailed scope) --------------------------------

export type FoundationGroup = {
  title: string;
  /** Items ending in * depend on access, recurring execution or verification. */
  items: string[];
};

export const FOUNDATION: FoundationGroup[] = [
  {
    title: "Technical SEO",
    items: [
      "Comprehensive website audit",
      "Crawlability, indexability & canonicals",
      "Sitemap and robots.txt",
      "Broken links & assets",
      "Structured data validation",
    ],
  },
  {
    title: "On-page SEO",
    items: [
      "Search intent & metadata",
      "Heading and service-page architecture",
      "Semantic content structure",
      "Internal linking engineering",
    ],
  },
  {
    title: "Local search",
    items: [
      "Business entity & information consistency",
      "Service-area and industry strategy",
      "Citation opportunity research",
      "Google Business Profile recommendations",
    ],
  },
  {
    title: "Content & authority",
    items: [
      "Topical mapping & content gaps",
      "Customer question research",
      "Evidence-backed content",
      "Competitor opportunity research",
      "Duplicate content remediation",
    ],
  },
  {
    title: "Performance & CRO",
    items: [
      "Image optimization",
      "Mobile and performance testing*",
      "Conversion pathway evaluation",
      "Accessibility and form checks*",
    ],
  },
  {
    title: "Quality & maintenance",
    items: [
      "Recurring audits and corrections*",
      "Migration and redirect protection",
      "Automated QA validation",
      "Post-update verification*",
      "Monthly progress reporting*",
    ],
  },
];

export const FOUNDATION_FOOTNOTE =
  "* Depends on website access, an agreed monthly schedule, or a verification step we set up with you.";

export const NO_GUARANTEE =
  "Implementation depends on website access, platform capabilities and verified business information. Search rankings, leads, AI mentions and citations are not guaranteed.";
