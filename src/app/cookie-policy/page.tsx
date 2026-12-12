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
  const updated = "December 11, 2026";
  const analyticsOn = Boolean(GA_MEASUREMENT_ID);

  return (
    <>
      <Navbar light ctaHref="/#book" />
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
                  href="/privacy#free-audit"
                  className="text-signal-dim underline underline-offset-2"
                >
                  free audit pages section of our Privacy Policy
                </Link>{" "}
                has the detail.
              </p>
            </section>

            <section>
              <h2 className={h2}>4. The full list</h2>
              <div
                className="mt-4 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-dim"
                tabIndex={0}
                role="region"
                aria-label="Cookie list, scrollable"
              >
                <table className="w-full min-w-[560px] border-collapse text-left text-[0.9rem]">
                  <caption className="sr-only">Cookies and browser storage used on rankmyservices.io</caption>
                  <thead>
                    <tr className="border-b border-border text-ink">
                      <th scope="col" className="py-2 pr-4 font-semibold">Name</th>
                      <th scope="col" className="py-2 pr-4 font-semibold">Set by</th>
                      <th scope="col" className="py-2 pr-4 font-semibold">Purpose</th>
                      <th scope="col" className="py-2 font-semibold">Lasts</th>
                    </tr>
                  </thead>
                  <tbody className="[&_td]:border-b [&_td]:border-border [&_td]:py-2 [&_td]:pr-4 [&_td]:align-top">
                    <tr>
                      <td>_ga, _ga_*</td>
                      <td>Google Analytics (only when analytics is on)</td>
                      <td>Counts visits and button taps</td>
                      <td>Up to 2 years</td>
                    </tr>
                    <tr>
                      <td>rms_ad_optout</td>
                      <td>This website (browser storage)</td>
                      <td>Remembers that you turned measurement off</td>
                      <td>Until you clear it</td>
                    </tr>
                    <tr>
                      <td>_fbp, _fbc</td>
                      <td>Meta Pixel (free audit pages only)</td>
                      <td>Measures whether an ad led to an audit request</td>
                      <td>Up to 90 days</td>
                    </tr>
                    <tr>
                      <td>rms_fired_*</td>
                      <td>This website (browser storage, free audit pages only)</td>
                      <td>Stops the same audit request being counted twice</td>
                      <td>Until you clear it</td>
                    </tr>
                    <tr>
                      <td>rms_funnel_*, rms_fbclid</td>
                      <td>This website (session storage, free audit pages only)</td>
                      <td>Keeps the campaign and your first name between audit steps</td>
                      <td>Until you close the tab</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className={h2}>5. Other companies&rsquo; pages</h2>
              <p className="mt-3">
                Some buttons take you to another company&rsquo;s page: plan checkout runs on Stripe, the audit
                booking calendar is provided by Google, and our business profile is on Google Maps. Those pages set
                their own cookies under their own policies.
              </p>
            </section>

            <section>
              <h2 className={h2}>6. Turn measurement off</h2>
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
              <h2 className={h2}>7. Changes and contact</h2>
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
