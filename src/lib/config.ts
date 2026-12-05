// Central place for values you'll swap in before launch.
// Nothing below needs to change to run the site locally.

export const BRAND_NAME = "RankMyServices";

export const SITE_URL = "https://rankmyservices.io";

export const CALENDLY_URL = "https://calendly.com/rankmyservices/30min";

export const CONTACT_EMAIL = "christian@rankmyservices.io";

export const PRIMARY_CTA = "See How You Rank in AI Search";
export const PRIMARY_CTA_SHORT = "See Your AI Visibility";

// Section links use an absolute "/#..." path (not a bare "#...") for any
// section that only exists on the homepage, so they still work correctly
// when clicked from a different page (e.g. /seo) instead of silently doing
// nothing. Sections that exist on every page using <Navbar /> (SEO vs GEO,
// FAQ) can stay as plain in-page hashes.
export const NAV_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "SEO vs GEO", href: "#what-is-geo" },
  { label: "Services", href: "/services" },
  { label: "FAQ", href: "#faq" },
] as const;

export const PHONE_DISPLAY = "385-503-3839";
export const PHONE_E164 = "+13855033839";

// Date of the last substantive content release. Used for sitemap lastmod so
// crawlers see a real change date instead of "now" on every build.
export const CONTENT_UPDATED = "2026-12-04";

// GEO + AEO plan: recurring commitments (1 new authority page monthly,
// ongoing content refinement, monthly progress report, dedicated support).
// /inject runs on demand; it does not schedule anything by itself. Turn this
// on only once a real monthly fulfillment process and a named support owner
// exist. While false, those lines are left off the public card and the
// detailed sections describe the work without a monthly cadence.
export const GEO_RECURRING_CONFIRMED = false;
