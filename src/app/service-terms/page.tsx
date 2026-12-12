import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/config";

// Owner-supplied policies (2026-12-11). Nothing here adds a term the owner did
// not state; details that live in each client's signed agreement are pointed
// to, not invented. Legal wording is the owner's (or their adviser's) to approve.

export const metadata: Metadata = pageMetadata({
  path: "/service-terms",
  title: "Service Terms, Cancellation & Refund Policy",
  description:
    "How Rank My Services agreements work: month-to-month and six-month terms, how to cancel, our refund policy, what we do and do not guarantee, and who owns what.",
});

const h2 = "font-display text-[1.3rem] font-bold text-ink";
const link = "text-signal-dim underline underline-offset-2";

export default function ServiceTerms() {
  const updated = "December 15, 2026";

  return (
    <>
      <Navbar light ctaHref="/#book" />
      <main id="main" className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
        <div className="container-page max-w-3xl">
          <h1 className="font-display text-[2.2rem] font-bold tracking-tight text-ink sm:text-[2.8rem]">
            Service Terms, Cancellation &amp; Refund Policy
          </h1>
          <p className="mt-3 text-[0.9rem] text-ink-soft">Last updated: {updated}</p>
          <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-soft">
            This page summarizes how {BRAND_NAME} service agreements, cancellations and refunds work. Your signed
            service agreement sets the exact terms for your account. Where this page and your signed agreement
            differ, the agreement applies. For how this website may be used, see our{" "}
            <Link href="/terms" className={link}>
              website Terms
            </Link>
            .
          </p>

          <div className="mt-10 space-y-9 text-[1rem] leading-relaxed text-ink-soft">
            <section>
              <h2 className={h2}>1. Service agreements</h2>
              <p className="mt-3">
                {BRAND_NAME} offers flexible service agreements. The arrangement depends on your needs, the plan
                you choose and the agreed scope of work. Available arrangements may include:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Month-to-month service agreements.</li>
                <li>Six-month service commitments.</li>
              </ul>
              <p className="mt-3">
                The commitment and pricing that apply to you are set out in your individual service agreement
                before services begin.
              </p>
            </section>

            <section>
              <h2 className={h2}>2. Buying a plan online</h2>
              <p className="mt-3">
                Some plans can be bought directly through a secure Stripe checkout page. By completing a purchase
                you accept these Service Terms. Unless you and {BRAND_NAME} have signed a different agreement, an
                online purchase is a month-to-month agreement at the published plan price, billed in advance each
                month to the payment method you provide until it is cancelled as described below.
              </p>
              <p className="mt-3">
                After purchase we contact you within one business day to begin onboarding. Work starts once we have
                the website access and business information needed to do it.
              </p>
            </section>

            <section>
              <h2 className={h2}>3. Payment</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Plan fees, any one-time setup fees and the billing schedule are stated before you pay.</li>
                <li>
                  Advertising spend paid to platforms such as Google or Meta, and other third-party costs, are
                  separate from our fees unless your agreement says otherwise.
                </li>
                <li>If a payment fails, we will contact you, and work may pause until the account is current.</li>
              </ul>
            </section>

            <section>
              <h2 className={h2}>4. What we need from you</h2>
              <p className="mt-3">
                To do the agreed work we need timely website and account access, accurate business information and
                your approval of new content before it is published. Delays in providing these can delay the work.
                You confirm that you have the right to give us that access and that the content and claims you
                supply are accurate.
              </p>
            </section>

            <section>
              <h2 className={h2}>5. How do I cancel?</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Month-to-month clients give at least 30 days&rsquo; written notice before their next renewal to
                  avoid the next recurring charge.
                </li>
                <li>
                  Clients on a fixed-term commitment follow the cancellation terms in their signed service
                  agreement.
                </li>
                <li>
                  No further recurring charges are made after the applicable commitment and cancellation period
                  has ended.
                </li>
                <li>Outstanding balances for services already provided remain payable.</li>
              </ul>
              <p className="mt-3">
                To cancel, write to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className={h2}>6. Refund policy</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Payments for completed work and services already delivered are nonrefundable, subject to
                  applicable law and your signed agreement.
                </li>
                <li>We do not offer money-back guarantees.</li>
              </ul>
            </section>

            <section>
              <h2 className={h2}>7. What we do and do not guarantee</h2>
              <p className="mt-3">
                We do not guarantee specific Google rankings, AI recommendations, traffic increases, lead
                quantities or revenue outcomes. Search engines and AI platforms are run by other companies, and
                no agency controls what they show.
              </p>
              <p className="mt-3">
                We commit to performing the agreed services, using legitimate optimization practices and
                providing transparent performance reporting.
              </p>
            </section>

            <section>
              <h2 className={h2}>8. Who owns the website and the work?</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  You keep ownership of your original business content, your branding and the agreed website
                  deliverables once they are paid in full.
                </li>
                <li>
                  {BRAND_NAME} keeps ownership of its proprietary software, internal tools, automation engines,
                  optimization systems, reusable frameworks and intellectual property.
                </li>
                <li>
                  Any ongoing hosting, licensing, third-party subscriptions or website transfer arrangements are
                  defined in your service agreement.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={h2}>9. Questions</h2>
              <p className="mt-3">
                Ask before you sign. Email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                  {CONTACT_EMAIL}
                </a>{" "}
                or call or text {PHONE_DISPLAY}. Plan prices are published on our{" "}
                <Link href="/services/search-optimization" className={link}>
                  plans and pricing page
                </Link>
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
