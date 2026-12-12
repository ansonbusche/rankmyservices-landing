// Central place for values you'll swap in before launch.
// Nothing below needs to change to run the site locally.

// Official business name (owner decision 2026-12-11; matches the Google Business
// Profile and Facebook Page). BRAND_WORDMARK is the one-word logo lockup only.
export const BRAND_NAME = "Rank My Services";
export const BRAND_WORDMARK = "RankMyServices";

export const SITE_URL = "https://rankmyservices.io";

// Owner's Google Calendar booking page (Google Meet call). Owner-supplied 2026-12-11;
// replaces the retired Calendly scheduler everywhere on the main site.
export const MEETING_URL = "https://calendar.app.google/yhkD3YnwrZwSpfGf8";

export const CONTACT_EMAIL = "anson@rankmyservices.io";

// Meta Pixel / dataset "RankMyServices Website" in the Rank My Services
// business portfolio. Pixel IDs are public (they appear in page source);
// the Conversions API token is NOT and lives only in META_CAPI_TOKEN.
// Google Calendar appointment schedule for the 30-minute visibility review.
// Used on /free-visibility-audit when in-page booking (Google Calendar API) isn't configured.
export const BOOKING_URL = "https://calendar.app.google/ZdS2agyd6ob8QGmc8";
// Same schedule, in Google's embeddable form (gv=true), shown inside the funnel's booking step.
export const BOOKING_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ23fH4OpzL7jA-21l7CcH__oy5uyaOUXXShCm9aCRgcpbcx0RmtfvE83-BGe97pfkePPIs28Irq?gv=true";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1174471494979220";

// Google Analytics 4 Measurement ID ("G-..."). Set in Netlify; empty means no analytics loads.
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

export const PRIMARY_CTA = "Get Started";
export const PRIMARY_CTA_SHORT = "Get Started";

// Section links use an absolute "/#..." path (not a bare "#...") for any
// section that only exists on the homepage, so they still work correctly
// when clicked from a different page (e.g. /seo) instead of silently doing
// nothing. Not every page with <Navbar /> has those sections (About, Contact,
// the guides and the legal pages do not), so every section link is absolute.
export const NAV_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "SEO vs GEO", href: "/#what-is-geo" },
  { label: "SEO & AI Search", href: "/services/search-optimization" },
  { label: "Services", href: "/services" },
  { label: "FAQ", href: "/#faq" },
] as const;

// Business line: people can call or text it.
export const PHONE_DISPLAY = "(385) 550-7726";
export const PHONE_E164 = "+13855507726";
export const TEL_HREF = `tel:${PHONE_E164}`;
export const SMS_HREF = `sms:${PHONE_E164}`;

// Verified company profiles (owner-approved fact ids). Used for visible links
// and Organization sameAs. Add a profile here only once it is verified.
// Owner-provided 2026-12-08 (in chat): business hours and reply-time promise.
export const BUSINESS_HOURS = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "09:00",
  closes: "17:00",
  display: "Mon–Fri, 9am–5pm Mountain Time",
} as const;
export const REPLY_PROMISE = "We reply within one business day.";

export const GBP_URL = "https://www.google.com/maps?cid=6911365878538925676"; // fact gbp-profile
// Facebook Page "Rank My Services" (Page ID 61597209609625), created by the owner 2026-12-09.
export const FACEBOOK_URL = "https://www.facebook.com/people/Rank-My-Services/61597209609625/";
// LinkedIn company page, owner-supplied 2026-12-11.
export const LINKEDIN_URL = "https://www.linkedin.com/company/rankmyservices/";
export const COMPANY_PROFILES = [
  { label: "Google Business Profile", href: GBP_URL },
  { label: "Facebook", href: FACEBOOK_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
] as const;

// Date of the last substantive content release. Used for sitemap lastmod so
// crawlers see a real change date instead of "now" on every build.
export const CONTENT_UPDATED = "2026-12-11";


// Service navigation (services pages navbar + mobile strip). SEO and GEO + AEO
// live under one "SEO & AI Search" item; /services/seo and /services/geo stay
// as their own landing pages and highlight it.
export const SERVICE_NAV = [
  {
    label: "SEO & AI Search",
    href: "/services/search-optimization",
    match: ["search-optimization", "seo", "geo"],
  },
  { label: "Google Ads", href: "/services/google-ads", match: ["google-ads"] },
  { label: "Meta Ads", href: "/services/meta-ads", match: ["meta-ads"] },
] as const;
