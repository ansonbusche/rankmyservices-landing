import type { Metadata } from "next";
import { Check, Search, Sparkles, MapPin, Gauge, FileSearch, Users, MousePointerClick, Wrench, ListChecks, ShieldCheck } from "lucide-react";
import { BRAND_NAME, SITE_URL } from "@/lib/config";
import { AuditFunnelForm } from "@/components/funnel/AuditFunnelForm";
import { MetaPixel } from "@/components/funnel/MetaPixel";
import { FunnelFooter, FunnelHeader } from "@/components/funnel/FunnelChrome";

const title = "Free Google & AI Visibility Audit for Local Service Businesses";
const description =
  "Discover how visible your business is across Google and AI-powered search with a free, personalized online visibility audit. No obligation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/free-visibility-audit" },
  // Paid-traffic landing page: kept out of the index so it doesn't compete
  // with the main site's organic pages.
  robots: { index: false, follow: false },
  openGraph: { type: "website", url: `${SITE_URL}/free-visibility-audit`, siteName: BRAND_NAME, title, description, locale: "en_US" },
};

const DELIVERABLES = [
  { icon: Search, t: "Google search visibility", d: "How your business appears for the searches your customers use." },
  { icon: MapPin, t: "Local search presence", d: "Your Google Business Profile and local listings, and how they compare." },
  { icon: Sparkles, t: "AI search visibility", d: "Whether AI assistants mention your business when asked for a provider like you." },
  { icon: FileSearch, t: "Crawlability & indexing", d: "Barriers that can stop search engines and AI crawlers from reading your site." },
  { icon: ListChecks, t: "Content & business information", d: "Whether your services, service area and details are clear and consistent." },
  { icon: Wrench, t: "Technical website issues", d: "Speed, mobile, structured data and other technical basics." },
  { icon: Users, t: "Competitor visibility", d: "Which local competitors show up where you don’t, and what they do differently." },
  { icon: MousePointerClick, t: "Conversion opportunities", d: "Friction that may stop visitors from calling or requesting a quote." },
  { icon: Gauge, t: "Prioritized recommendations", d: "Clear next steps, ordered by likely impact and effort." },
];

const FAQS = [
  {
    q: "Is the audit actually free?",
    a: "Yes. There is no cost, no credit card and no obligation. Once you book a call, we review your online visibility before it, walk you through what we found, and you decide whether you want any help. If you do, we’ll explain options and pricing clearly — you’re never committed to anything by booking.",
  },
  {
    q: "What is AI search visibility?",
    a: "It’s how often AI assistants and AI-powered search features — such as ChatGPT, Gemini, Perplexity and Google’s AI Overviews — mention or recommend your business when people ask for a provider in your industry and area. Answers vary by question, platform, location and user, so we look at a range of realistic questions rather than a single result.",
  },
  {
    q: "Is this different from traditional SEO?",
    a: "They overlap. Traditional SEO focuses on where your website ranks in search results. AI visibility looks at whether AI-generated answers mention your business. Many of the same foundations matter for both — clear business information, a crawlable website, helpful content and a strong local presence — which is why the audit covers both.",
  },
  {
    q: "What will happen during my consultation?",
    a: "It’s a 30-minute call. We walk you through your personalized findings, explain what’s affecting your visibility, point out the improvements we’d prioritize, and answer your questions. There’s no pressure to buy anything.",
  },
  {
    q: "Do I need an existing website?",
    a: "No. If you don’t have a website yet, we can still review your Google Business Profile, local listings, AI visibility and competitors, and explain what a website would need to support your visibility.",
  },
  {
    q: "Can you guarantee rankings?",
    a: "No — and you should be cautious of anyone who does. Nobody can guarantee search rankings, AI recommendations, traffic, leads or revenue. Search engines and AI platforms make their own decisions. What we can do is show you what we find, explain it plainly, and recommend improvements that address the issues.",
  },
];

export default function FreeVisibilityAuditPage() {
  return (
    <>
      <MetaPixel viewContent />
      <FunnelHeader />
      <main id="main" className="flex-1 bg-paper">
        {/* Hero + form */}
        <section className="relative overflow-hidden bg-night pb-16 pt-24 sm:pb-24 sm:pt-28">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_30%_0%,rgba(255,75,46,0.22),transparent_70%)]" />
          <div className="container-page relative grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
            <div className="lg:pt-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal/10 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-signal">
                For local service businesses
              </span>
              <h1 className="mt-6 font-display text-[2.3rem] font-bold leading-[1.04] tracking-tight text-cream-on-dark sm:text-[3.3rem]">
                When Customers Ask AI Who to Hire, Does Your Business Show Up?
              </h1>
              <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-cream-on-dark-soft">
                Book a free 30-minute call. Before it, we run a personalized audit of how visible your business is
                across Google and AI-powered search, then walk you through what we found.
              </p>
              <a href="#get-audit" className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-signal-dim px-6 py-4 text-[1rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,77,46,0.65)] sm:w-auto lg:hidden">
                Book My Free Visibility Call
              </a>
              <p className="mt-3 text-[0.85rem] text-cream-on-dark-soft lg:hidden">For local service-based businesses. Free audit. No obligation.</p>
              <ul className="mt-7 space-y-2.5 text-[0.98rem] text-cream-on-dark">
                {["Book a free 30-minute call in about a minute", "We run your personalized audit before the call", "Free. No obligation."].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Check className="size-4 text-signal" /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-7 hidden text-[0.85rem] text-cream-on-dark-soft lg:block">
                Roofing · HVAC · Plumbing · Landscaping · Electrical · Remodeling · Concrete · Pest control · Cleaning · and more
              </p>
            </div>

            <div id="get-audit" className="scroll-mt-6 rounded-3xl border border-border-strong bg-white p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] sm:p-8">
              <AuditFunnelForm />
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="py-20 sm:py-24">
          <div className="container-page max-w-3xl">
            <h2 className="font-display text-[1.9rem] font-bold leading-tight tracking-tight text-ink sm:text-[2.3rem]">
              Customers find local businesses in more places than they used to
            </h2>
            <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
              <p>
                People still search Google for a roofer, plumber or landscaper. Many now also ask AI assistants and
                see AI-generated answers at the top of search results. Each of these can recommend different businesses.
              </p>
              <p>
                It&rsquo;s common for a business with great work and loyal customers to be hard to find online &mdash;
                because its website is difficult for search engines to read, its business details are inconsistent, or
                competitors have simply done more to make themselves visible.
              </p>
              <p>
                Visibility isn&rsquo;t the only thing that drives revenue, and improving it doesn&rsquo;t guarantee
                results. But you can&rsquo;t fix what you can&rsquo;t see. The audit shows you where you stand.
              </p>
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="border-y border-border bg-paper-alt py-20 sm:py-24">
          <div className="container-page">
            <div className="max-w-2xl">
              <h2 className="font-display text-[1.9rem] font-bold leading-tight tracking-tight text-ink sm:text-[2.3rem]">
                What your free audit can cover
              </h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">
                Where it&rsquo;s technically possible for your business and website, we review:
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DELIVERABLES.map(({ icon: Icon, t, d }) => (
                <div key={t} className="rounded-2xl border border-border bg-white/70 p-6 backdrop-blur-sm">
                  <Icon className="size-5 text-signal" aria-hidden />
                  <h3 className="mt-3 font-display text-[1.08rem] font-bold text-ink">{t}</h3>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-soft">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 sm:py-24">
          <div className="container-page">
            <h2 className="font-display text-[1.9rem] font-bold tracking-tight text-ink sm:text-[2.3rem]">How it works</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                ["Tell us about your business", "A short form. About a minute."],
                ["Book your free call", "Pick a 30-minute time from our live calendar."],
                ["We audit, then walk you through it", "We run your audit before the call and go through the findings and what we’d fix first."],
              ].map(([t, d], i) => (
                <li key={t} className="rounded-2xl border border-border bg-white p-6">
                  <span className="font-mono text-[0.8rem] font-semibold text-signal-dim">STEP {i + 1}</span>
                  <h3 className="mt-2 font-display text-[1.15rem] font-bold text-ink">{t}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Trust: honest commitments (no testimonials until verified ones exist) */}
        <section className="bg-night py-20 sm:py-24">
          <div className="container-page max-w-4xl">
            <ShieldCheck className="size-7 text-signal" aria-hidden />
            <h2 className="mt-4 font-display text-[1.9rem] font-bold tracking-tight text-cream-on-dark sm:text-[2.3rem]">
              What you can expect from us
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Findings based on what we actually measure for your business — nothing made up.",
                "Plain-English explanations, not jargon.",
                "No guarantees we can’t keep. Nobody controls Google or AI answers.",
                "No obligation and no pressure. The audit is yours either way.",
              ].map((t) => (
                <li key={t} className="flex gap-3 rounded-2xl border border-border-on-dark bg-white/[0.03] p-5 text-[0.98rem] leading-relaxed text-cream-on-dark">
                  <Check className="mt-1 size-4 shrink-0 text-signal" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 sm:py-24">
          <div className="container-page max-w-3xl">
            <h2 className="font-display text-[1.9rem] font-bold tracking-tight text-ink sm:text-[2.3rem]">Frequently asked questions</h2>
            <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
              {FAQS.map(({ q, a }) => (
                <details key={q} className="group p-5 sm:p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.05rem] font-bold text-ink">
                    {q}
                    <span aria-hidden className="text-signal transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{a}</p>
                </details>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a href="#get-audit" className="inline-flex items-center justify-center rounded-full bg-signal-dim px-8 py-4 text-[1rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,77,46,0.65)] transition-colors hover:bg-ink">
                Book My Free Visibility Call
              </a>
              <p className="mt-3 text-[0.85rem] text-ink-soft">For local service-based businesses. Free audit. No obligation.</p>
            </div>
          </div>
        </section>
      </main>
      <FunnelFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </>
  );
}
