import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageSquare, Phone } from "lucide-react";
import { BRAND_NAME, PHONE_DISPLAY, SITE_URL, SMS_HREF, TEL_HREF } from "@/lib/config";
import { BookedVideo } from "@/components/BookedVideo";

// Standalone pre-call page. Sent by hand (text/email) to people who booked a call, so it is
// unlinked from the site nav, left out of the sitemap, and kept out of search results.
// No forms, no pixels, no automations. The preview image (opengraph-image.jpg) is what shows
// when the link is pasted into a text message.
const title = "You're booked — watch this before our call";
const description = "A quick look at what we do, and what to expect on our call.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/before-our-call" },
  robots: { index: false, follow: false },
  openGraph: { type: "website", url: `${SITE_URL}/before-our-call`, siteName: BRAND_NAME, title, description, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

const PREP = [
  "Your Google Meet link is in your email",
  "Join from a laptop, somewhere quiet",
  "Have your website handy",
  "Think about the services & areas you want more jobs in",
];

export default function BeforeOurCallPage() {
  return (
    <>
      <header className="border-b border-night-soft bg-night">
        <div className="container-page flex h-16 items-center justify-between">
          <span className="flex items-center gap-2.5 text-cream-on-dark">
            <span className="flex size-7 items-center justify-center rounded-full bg-signal text-[0.7rem] font-black text-ink">R</span>
            <span className="font-display text-[1.02rem] font-extrabold tracking-tight">{BRAND_NAME}</span>
          </span>
          <a href={TEL_HREF} className="text-[0.85rem] font-semibold text-cream-on-dark-soft hover:text-cream-on-dark">
            {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <main className="relative flex-1 overflow-hidden bg-night pb-20 pt-10 sm:pt-14">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_40%_at_50%_0%,rgba(255,75,46,0.2),transparent_70%)]" />
        <div className="container-page relative mx-auto max-w-xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal/10 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-signal">
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
            You&rsquo;re booked
          </span>
          <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.06] tracking-tight text-cream-on-dark sm:text-[2.8rem]">
            Watch this before our call
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-cream-on-dark-soft">
            A quick look at what we do, and what to expect when we talk. Tap play, sound on.
          </p>

          <div className="mx-auto mt-8 w-full max-w-[400px]">
            <BookedVideo src="/videos/before-our-call.mp4" poster="/videos/before-our-call-poster.jpg" />
          </div>

          <section aria-labelledby="prep" className="mx-auto mt-12 max-w-md text-left">
            <h2 id="prep" className="font-display text-[1.5rem] font-bold tracking-tight text-cream-on-dark">
              Before our call
            </h2>
            <ul className="mt-5 space-y-3">
              {PREP.map((item) => (
                <li key={item} className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-signal text-white">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[1rem] font-medium leading-snug text-cream-on-dark">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-6">
            <p className="text-[1rem] text-cream-on-dark">Questions before then?</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={TEL_HREF} className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 text-[0.95rem] font-semibold text-white hover:bg-signal-dim">
                <Phone className="size-4" aria-hidden /> Call {PHONE_DISPLAY}
              </a>
              <a href={SMS_HREF} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[0.95rem] font-semibold text-cream-on-dark hover:bg-white/[0.06]">
                <MessageSquare className="size-4" aria-hidden /> Text us
              </a>
            </div>
          </section>

          <p className="mt-10 font-display text-[1.35rem] font-bold text-cream-on-dark">
            See you soon. <span className="text-signal">— Anson</span>
          </p>
        </div>
      </main>

      <footer className="border-t border-night-soft bg-night py-8">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-6 text-[0.8rem] text-cream-on-dark-soft">
          <span>&copy; {new Date().getFullYear()} {BRAND_NAME}</span>
          <Link href="/privacy" className="py-2 hover:text-cream-on-dark">Privacy Policy</Link>
          <Link href="/terms" className="py-2 hover:text-cream-on-dark">Terms</Link>
        </div>
      </footer>
    </>
  );
}
