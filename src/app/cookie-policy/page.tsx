import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyChoices } from "@/components/PrivacyChoices";
import { pageMetadata } from "@/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL, GA_MEASUREMENT_ID } from "@/lib/config";

export const metadata: Metadata = pageMetadata({
  path: "/cookie-policy",
  title: "Cookie Policy",
  description:
    "Which cookies and browser storage the Rank My Services website uses, what each one is for, and how to turn measurement off.",
});

const h2 = "font-display text-[1.3rem] font-bold text-ink";

export default function CookiePolicy() {
  const updated = "December 15, 2026";
  const analyticsOn = Boolean(GA_MEASUREMENT_ID);

  return (
    <>
      <Navbar light />
      <main id="main" className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
        <div className="container-page max-w-3xl">
          <h1 className="font-display text-[2.2rem] font-bold tracking-tight text-ink sm:text-[2.8rem]">
            Cookie Policy
          </h1>
          <p className="mt-3 text-[0.9rem] text-ink-soft">Last updated: {updated}</p>

          <div className="mt-10 space-y-9 text-[1rem] leading-relaxed text-ink-soft">
            <section>
              <h2 className={h2}>1. What this page covers</h2>
              <p className="mt-3">
                This page lists the cookies and browser storage the {BRAND_NAME} website uses. It adds to our{" "}
                <Link href="/privacy" className="text-signal-dim underline underline-offset-2">
                  Privacy Policy
                </Link>
                . A cookie is a small file a website saves in your browser. Browser storage works the same way and
                is covered here too.
              </p>
            </section>

            <section>
              <h2 className={h2}>2. What the main website uses</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-ink">Advertising cookies:</strong> none. The main website loads no
                  advertising pixels.
                </li>
                <li>
                  <strong className="text-ink">Analytics:</strong>{" "}
                  {analyticsOn
                    ? "Google Analytics 4 counts visits, the pages viewed, and taps on the call, text and form buttons. It sets first-party cookies (names starting with _ga) that last up to two years. Google's advertising features are switched off."
                    : "none at the moment. If we add an analytics tool, this page will name it before it is switched on."}
                </li>
                <li>
                  <strong className="text-ink">Fonts:</strong> served from this website. No request goes to an
                  outside font service.
                </li>
                <li>
                  <strong className="text-ink">Your measurement choice:</strong> if you use the switch below, one
                  entry (rms_ad_optout) is saved in this browser so the choice is remembered.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={h2}>3. What the free audit pages use</h2>
              <p className="mt-3">
                The free visibility audit pages are reached from our Facebook and Instagram ads. Those pages use the
                Meta Pixel, which sets Meta cookies (_fbp and _fbc) to measure whether an ad led to an audit request.
                They also keep the campaign that brought you there, and your first name for the confirmation page, in
                session storage, which clears when you close the tab. The{" "}
                <Link
                  href="/free-visibility-audit/privacy-notice"
                  className="text-signal-dim underline underline-offset-2"
                >
                  audit privacy notice
                </Link>{" "}
                has the detail.
              </p>
            </section>

            <section>
              <h2 className={h2}>4. Other companies&rsquo; pages</h2>
              <p className="mt-3">
                Some buttons take you to another company&rsquo;s page: plan checkout runs on Stripe, the audit
                booking calendar is provided by Google, and our business profile is on Google Maps. Those pages set
                their own cookies under their own policies.
              </p>
            </section>

            <section>
              <h2 className={h2}>5. Turn measurement off</h2>
              <p className="mt-3">
                We do not show a cookie banner. Instead, measurement is off automatically when your browser sends the
                Global Privacy Control signal, and you can switch it off here at any time. The switch covers analytics
                on the main website and the Meta Pixel on the audit pages.
              </p>
              <div className="mt-5">
                <PrivacyChoices />
              </div>
              <p className="mt-5">
                You can also block or delete cookies in your browser settings. The website works without them.
              </p>
            </section>

            <section>
              <h2 className={h2}>6. Changes and contact</h2>
              <p className="mt-3">
                When the tools on this website change, we update this page and the date above. Questions? Email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-signal-dim underline underline-offset-2">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
