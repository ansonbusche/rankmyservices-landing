import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { BookingCTA } from "@/components/BookingCTA";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import Link from "next/link";
import { BRAND_NAME } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const title = "About Us: An SEO + AI Search Visibility Company";
const description =
  "RankMyServices helps established, owner-led businesses rank higher on Google and get discovered, cited, and recommended by ChatGPT, Claude, Gemini, and Perplexity.";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title,
  description,
});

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
      <main className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
        <div className="container-page max-w-3xl">
          <h1 className="font-display text-[2.2rem] font-bold tracking-tight text-ink sm:text-[2.8rem]">
            About {BRAND_NAME}
          </h1>
          <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
            <p>
              {BRAND_NAME} is an SEO and AI Search Visibility company. We
              help established, owner-led businesses rank higher on Google
              search while also increasing how often they&rsquo;re
              discovered, cited, and recommended by ChatGPT, Claude, Gemini,
              Perplexity, and other AI-powered search tools.
            </p>
            <p>
              We run SEO and GEO together as one monthly program instead of
              two disconnected services &mdash; technical and local SEO,
              content, and citations on one side, and the schema, authority
              signals, and AI-visibility tracking that AI platforms look for
              on the other.
            </p>

            <h2 className="pt-4 font-display text-[1.4rem] font-bold text-ink">
              What we actually do each month
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">SEO:</strong> technical audits,
                on-page optimization, local SEO and Google Business Profile
                management, citations, and content &mdash; see{" "}
                <Link href="/services/seo" className="text-signal-dim underline">SEO plans</Link>.
              </li>
              <li>
                <strong className="text-ink">GEO:</strong> authority content,
                FAQ and article schema, author credentials and citations that
                AI systems can trust &mdash; see{" "}
                <Link href="/services/geo" className="text-signal-dim underline">GEO plans</Link>.
              </li>
              <li>
                <strong className="text-ink">Tracking:</strong> monthly AI
                visibility across ChatGPT, Claude, Gemini, and Perplexity,
                using a fixed set of high-intent customer questions.
              </li>
            </ul>

            <h2 className="pt-4 font-display text-[1.4rem] font-bold text-ink">
              What we won&rsquo;t do
            </h2>
            <p>
              We don&rsquo;t pay AI platforms for placement, buy sponsored
              rankings, write fake reviews, or promise a guaranteed #1 spot.
              AI answers change by prompt, platform, and user, so we optimize
              what&rsquo;s within our control and report what actually
              changes. Early movement typically shows in 3&ndash;6 months,
              with most campaigns maturing in 6&ndash;12.
            </p>

            <h2 className="pt-4 font-display text-[1.4rem] font-bold text-ink">
              Who we work with
            </h2>
            <p>
              Established businesses with real-world credibility, where one
              new customer is worth meaningful revenue and buyers research
              before they hire. Have questions first? Read our{" "}
              <Link href="/faq" className="text-signal-dim underline">FAQ</Link>{" "}
              or <Link href="/contact" className="text-signal-dim underline">contact us</Link>.
            </p>
          </div>
        </div>
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
