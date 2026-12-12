// Structured data (JSON-LD) shared across pages.
//
// Every entity gets a stable @id so pages can reference the same
// Organization / WebSite instead of re-declaring disconnected copies.
// Only facts already published on this site are used here: no invented
// addresses, ratings, reviews or social profiles. The organization's
// address is city/region only (American Fork, UT), never a street.

import {
  BRAND_NAME,
  BUSINESS_HOURS,
  COMPANY_PROFILES,
  CONTACT_EMAIL,
  PHONE_E164,
  SITE_URL,
} from "@/lib/config";
import type { ServiceCategory } from "@/lib/servicesData";
import { TOWNS } from "@/lib/towns";
import { GEO_PLAN, SEO_PLANS, STACK_PLANS, type PricingTier } from "@/lib/plans";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const AI_PLATFORMS = ["ChatGPT", "Claude", "Gemini", "Perplexity"];

export const organization = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: BRAND_NAME,
  // Distinguishes this business from similarly named companies (e.g. rankmyservices.com).
  alternateName: ["RankMyServices", "RankMyServices.io"],
  disambiguatingDescription:
    "Rank My Services is the SEO, GEO and AEO agency based in American Fork, Utah, at rankmyservices.io. Not affiliated with similarly named businesses, including rankmyservices.com.",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/icon.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/og-image.png`,
  description:
    "Rank My Services is an SEO and AI search visibility (GEO) company based in American Fork, Utah that helps established, owner-led businesses rank higher on Google and get discovered, cited, and recommended by ChatGPT, Claude, Gemini, and Perplexity.",
  slogan: "SEO and GEO for Google and AI search.",
  email: CONTACT_EMAIL,
  telephone: PHONE_E164,
  // Lowest published monthly plan price (Meta Ads Basic, servicesData.ts).
  priceRange: "From $630 per month",
  // City/region only (owner-reported base, fact id rms-base-american-fork);
  // no street address is published.
  address: {
    "@type": "PostalAddress",
    addressLocality: "American Fork",
    addressRegion: "UT",
    addressCountry: "US",
  },
  // Verified company profiles only (owner-approved fact ids). gbp-profile:
  // the existing Google Business Profile.
  sameAs: COMPANY_PROFILES.map((p) => p.href),
  // Owner-provided hours (Mountain Time; the business is in American Fork, UT).
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [...BUSINESS_HOURS.days],
    opens: BUSINESS_HOURS.opens,
    closes: BUSINESS_HOURS.closes,
  },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "State", name: "Utah" },
    { "@type": "AdministrativeArea", name: "Utah County, Utah" },
    { "@type": "City", name: "American Fork, Utah" },
    // One entry per town page at /utah/<town> (src/lib/towns.ts).
    ...TOWNS.map((t) => ({ "@type": "City", name: `${t.name}, Utah` })),
  ],
  knowsAbout: [
    "Search engine optimization",
    "Generative engine optimization",
    "Answer engine optimization",
    "Local SEO",
    "Google Business Profile optimization",
    "Structured data",
    "AI search visibility",
    "Google Ads",
    "Meta Ads",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: PHONE_E164,
    email: CONTACT_EMAIL,
    areaServed: "US",
    availableLanguage: "English",
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...BUSINESS_HOURS.days],
      opens: BUSINESS_HOURS.opens,
      closes: BUSINESS_HOURS.closes,
    },
  },
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: BRAND_NAME,
  description:
    "SEO and GEO services that help businesses rank in Google and get recommended by AI assistants.",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
};

/** Site-wide graph rendered in the root layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [organization, website],
};

function priceNumber(price: string) {
  return price.replace(/[^0-9.]/g, "");
}

/** Service + its published plans, for /services/[slug]. */
export function serviceSchema(service: ServiceCategory) {
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: `${service.name} ${service.accent}`,
    serviceType: service.label,
    url,
    description: service.description,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.label} plans`,
      itemListElement: service.tiers.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        description: tier.features.join("; "),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: priceNumber(tier.price),
          priceCurrency: "USD",
          unitText: tier.per.toUpperCase(),
        },
        url,
      })),
    },
  };
}

function offer(tier: PricingTier, url: string) {
  return {
    "@type": "Offer",
    name: tier.name,
    description: tier.features.join("; "),
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: priceNumber(tier.price),
      priceCurrency: "USD",
      unitText: "MONTH",
    },
    url,
  };
}

/** SEO & AI Search hub: one Service, every SEO / GEO + AEO / Stack plan. */
export function hubServiceSchema() {
  const url = `${SITE_URL}/services/search-optimization`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: "SEO & AI Search Optimization",
    serviceType: "Search engine optimization and generative/answer engine optimization",
    url,
    description:
      "Traditional SEO, GEO + AEO (AI search and answer engine optimization), or both combined as a Full Search Stack on one shared foundation.",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SEO & AI Search plans",
      itemListElement: [...SEO_PLANS, GEO_PLAN, ...STACK_PLANS].map((t) => offer(t, url)),
    },
  };
}

/** Utah landing page: the same SEO / GEO + AEO / Stack offer, Utah service area. */
export function utahServiceSchema(path: string, description: string) {
  const url = `${SITE_URL}${path}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: "SEO, GEO & AEO for Utah businesses",
    serviceType: "Search engine optimization and generative/answer engine optimization",
    url,
    description,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "State", name: "Utah" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SEO & AI Search plans",
      itemListElement: [...SEO_PLANS, GEO_PLAN, ...STACK_PLANS].map((t) => offer(t, `${SITE_URL}/services/search-optimization`)),
    },
  };
}

export function americanForkServiceSchema(path: string, description: string) {
  const url = `${SITE_URL}${path}`;
  return {
    ...utahServiceSchema(path, description),
    "@id": `${url}#service`,
    name: "SEO, GEO & AEO in American Fork, Utah",
    areaServed: [
      { "@type": "City", name: "American Fork, Utah" },
      { "@type": "AdministrativeArea", name: "Utah County, Utah" },
    ],
  };
}

export function utahCountyServiceSchema(path: string, description: string, cities: string[]) {
  const url = `${SITE_URL}${path}`;
  return {
    ...utahServiceSchema(path, description),
    "@id": `${url}#service`,
    name: "SEO, GEO & AEO in Utah County, Utah",
    areaServed: [
      { "@type": "AdministrativeArea", name: "Utah County, Utah" },
      ...cities.map((c) => ({ "@type": "City", name: `${c}, Utah` })),
    ],
  };
}

export function townServiceSchema(path: string, description: string, town: string, county: string) {
  const url = `${SITE_URL}${path}`;
  return {
    ...utahServiceSchema(path, description),
    "@id": `${url}#service`,
    name: `SEO, GEO & AEO in ${town}, Utah`,
    areaServed: [
      { "@type": "City", name: `${town}, Utah` },
      { "@type": "AdministrativeArea", name: `${county}, Utah` },
    ],
  };
}

/** Lightweight service list for the homepage and /services hub. */
export function serviceListSchema(services: ServiceCategory[]) {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/services#list`,
    name: `${BRAND_NAME} services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/services/${s.slug}`,
      name: `${s.name} ${s.accent}`,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/** A WebPage node tying a route to the site and organization. */
export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage";
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Renders one JSON-LD script tag. `<` is escaped so content can't break out. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export { AI_PLATFORMS };
