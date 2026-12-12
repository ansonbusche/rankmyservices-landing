import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/config";
import { FunnelFooter, FunnelHeader } from "@/components/funnel/FunnelChrome";

export const metadata: Metadata = {
  title: "Free Audit Privacy Notice",
  description: "How the free visibility audit pages handle your information and advertising measurement.",
  alternates: { canonical: "/free-visibility-audit/privacy-notice" },
  robots: { index: false, follow: false },
};

// Supplements the site-wide Privacy Policy for the /free-visibility-audit funnel.
export default function FunnelPrivacyNotice() {
  return (
    <>
      <FunnelHeader />
      <main id="main" className="flex-1 bg-paper pb-24 pt-28">
        <div className="container-page max-w-3xl space-y-6 text-[1rem] leading-relaxed text-ink-soft">
          <h1 className="font-display text-[2rem] font-bold tracking-tight text-ink">Free audit privacy notice</h1>
          <p className="text-[0.9rem] text-ink-faint">Last updated: December 9, 2026</p>
          <p>
            This notice applies to the {BRAND_NAME} free visibility audit pages and adds to our{" "}
            <Link href="/privacy" className="font-semibold text-ink underline">Privacy Policy</Link>.
          </p>

          <h2 className="font-display text-[1.25rem] font-bold text-ink">What we collect</h2>
          <p>
            When you request an audit we collect your name, business name, website, industry, city and state, email,
            phone number, your role in the business and, optionally, what you would most like to improve. We also record
            which ad or link brought you here (for example the campaign name). We use this to prepare your audit,
            schedule and hold your consultation, and contact you about your request.
          </p>

          <h2 className="font-display text-[1.25rem] font-bold text-ink">Where it is stored</h2>
          <p>
            Submissions are stored with our website host, Netlify. If you book a consultation, a Google Calendar event is
            created and Google sends you the invitation. We do not sell your information.
          </p>

          <h2 className="font-display text-[1.25rem] font-bold text-ink">Advertising measurement (Meta)</h2>
          <p>
            These pages use the Meta Pixel and Meta&rsquo;s Conversions API to measure whether our Facebook and Instagram
            ads lead to audit requests and booked consultations. This can include page views, the fact that a request or
            booking was completed, browser and device information, Meta cookie identifiers, and your email address,
            phone number, name, city and state in hashed (one-way encrypted) form so Meta can match the event to an ad.
            We do not send your business details or form answers to Meta.
          </p>
          <p>
            You can turn this off at any time with the &ldquo;Opt out of ad measurement&rdquo; link at the bottom of
            these pages, and we honor the Global Privacy Control browser signal. You can also manage ad preferences in
            your Meta account settings.
          </p>

          <h2 className="font-display text-[1.25rem] font-bold text-ink">Calls, texts and email</h2>
          <p>
            If you agree on the form, we may contact you by phone, text or email about your audit request and
            consultation only. Reply STOP to any text to opt out of texts. Submitting the form does not sign you up for
            marketing emails.
          </p>

          <h2 className="font-display text-[1.25rem] font-bold text-ink">Questions or deletion requests</h2>
          <p>
            Email {CONTACT_EMAIL} or call/text {PHONE_DISPLAY}, and we will delete your information where we are not
            required to keep it.
          </p>
        </div>
      </main>
      <FunnelFooter />
    </>
  );
}
