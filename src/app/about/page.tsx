import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { BookingCTA } from "@/components/BookingCTA";
import { CaseStudyStrip } from "@/components/CaseStudyStrip";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import Link from "next/link";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/config";
import { NO_GUARANTEE } from "@/lib/plans";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

// Company-first About page. Every statement describes the company, its
// published plans or how it works; no staff, credentials, client results or
// histories are claimed. Add verified company profiles (sameAs) and genuine,
// permissioned case studies here only once they exist.

const title = "About Us: SEO, GEO & AI Search Agency in Utah";
const description =
  "Rank My Services is an SEO, GEO and AEO agency based in American Fork, Utah, helping service businesses get found on Google and recommended by AI search.";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title,
  description,
});

const METHOD = [
  {
    t: "Research",
    d: "We start from the searches and AI questions your customers actually use, for the services and areas you really serve.",
  },
  {
    t: "Compare",
    d: "We look at which competitors appear in Google, local results and AI answers for those searches, and why.",
  },
  {
    t: "Improve",
    d: "We make approved, tested changes to pages, content, business information and structured data, one coherent change at a time.",
  },
  {
    t: "Measure and report",
    d: "Each month we report the work completed, what was measured, and what couldn't be measured, then set the next priorities.",
  },
];

const VALUES = [
  "Accurate business information everywhere, the same on every page and profile",
  "No fake reviews, bought links, invented results or copy-paste city pages",
  "Published prices and named monthly deliverables",
  "You keep your content, branding and paid-for website deliverables",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/about", name: title, description, type: "AboutPage" }),
          breadcrumbSchema([{ name: "About", path: "/about" }])
        )}
      />
      <Navbar light />
      <main id="main" className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
        <div className="container-page max-w-3xl">
          <h1 className="font-display text-[2.2rem] font-bold tracking-tight text-ink sm:text-[2.8rem]">
            About {BRAND_NAME}
          </h1>
          <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
            <p className="text-ink">
              {BRAND_NAME} is a search optimization agency based in American Fork, Utah. We help
              service businesses get found on Google and recommended by AI assistants such as
              ChatGPT, Claude, Gemini and Perplexity.
            </p>
            <p>
              For each client we keep a working list: the searches that
              matter, the competitors that show up for them, and the improvements worth making
              next. We work with businesses across Utah and the rest of the
              United States. If you&rsquo;re in Utah County, we can meet in person or online. The
              ongoing work is done remotely.
            </p>
            <p>
              {BRAND_NAME} is the American Fork agency at rankmyservices.io. We are not affiliated
              with other businesses that use a similar name, including rankmyservices.com.
            </p>

            <h2 className="pt-4 font-display text-[1.4rem] font-bold text-ink">How we work</h2>
            <ol className="space-y-3">
              {METHOD.map((m, i) => (
                <li key={m.t} className="flex gap-3">
                  <span className="font-display font-bold text-signal-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <strong className="text-ink">{m.t}.</strong> {m.d}
                  </span>
                </li>
              ))}
            </ol>

            <h2 className="pt-4 font-display text-[1.4rem] font-bold text-ink">Our monthly plans</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">SEO:</strong> technical and on-page SEO, local search,
                Google Business Profile recommendations, citation research and new content each
                month. See{" "}
                <Link href="/services/seo" className="text-signal-dim underline">SEO plans</Link>.
              </li>
              <li>
                <strong className="text-ink">GEO + AEO:</strong> conversational query research,
                answer-first content, entity consistency, structured data and AI crawler
                accessibility. See{" "}
                <Link href="/services/geo" className="text-signal-dim underline">GEO + AEO</Link>.
              </li>
              <li>
                <strong className="text-ink">Full Search Stack:</strong> both, on one shared
                foundation. Compare all plans on the{" "}
                <Link href="/services/search-optimization" className="text-signal-dim underline">
                  plans and pricing page
                </Link>
                .
              </li>
            </ul>

            <h2 className="pt-4 font-display text-[1.4rem] font-bold text-ink">What we stand for</h2>
            <ul className="list-disc space-y-2 pl-5">
              {VALUES.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            <p className="text-[0.95rem]">{NO_GUARANTEE}</p>

            <h2 className="pt-4 font-display text-[1.4rem] font-bold text-ink">Learn more or get in touch</h2>
            <p>
              Read our{" "}
              <Link href="/guides" className="text-signal-dim underline">guides</Link> on SEO costs,
              AI search and choosing an agency, see{" "}
              <Link href="/utah" className="text-signal-dim underline">how we work with Utah businesses</Link>, or
              contact us at{" "}
              <a href={`tel:${PHONE_E164}`} className="text-signal-dim underline">{PHONE_DISPLAY}</a> or{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-signal-dim underline">email</a>.
            </p>
          </div>
        </div>
        <section className="border-t border-border bg-paper py-20 sm:py-24">
          <div className="container-page">
            <CaseStudyStrip ids={["roofing-seo", "landscaping-geo", "multi-market-roofing-paid-search"]} title="Results from partner-run campaigns" />
          </div>
        </section>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
