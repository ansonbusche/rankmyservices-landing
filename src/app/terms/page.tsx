import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage, policyLink, type PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/config";

// Website terms of use. Paid services are governed by /service-terms and the
// client's signed agreement. Not legal advice: the owner or their adviser
// approves the wording (including governing law) before it is published.

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Use",
  description:
    "The terms that govern use of the Rank My Services website, free audits and on-site assistant, including acceptable use, intellectual property and liability.",
});

const sections: PolicySection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    body: (
      <>
        <p>
          These Terms of Use govern your use of rankmyservices.io and the free tools on it, including audits,
          snapshots and the on-site assistant. By using the website you agree to them. If you do not agree, please do
          not use the website.
        </p>
        <p>
          Paid services are governed by our{" "}
          <Link href="/service-terms" className={policyLink}>
            Service Terms, Cancellation &amp; Refund Policy
          </Link>{" "}
          and your signed service agreement. Where those and these Terms of Use differ on a paid service, the service
          documents apply.
        </p>
      </>
    ),
  },
  {
    id: "what-we-do",
    title: "What Rank My Services does",
    body: (
      <p>
        {BRAND_NAME} provides search engine optimization (SEO), generative and answer engine optimization (GEO and
        AEO), website work and paid advertising management for businesses. The website describes those services and
        publishes plan prices. Descriptions and prices can change; the terms of a paid engagement are the ones in
        your service agreement.
      </p>
    ),
  },
  {
    id: "no-guarantee",
    title: "No guaranteed outcomes",
    body: (
      <>
        <p>
          Search engines and AI platforms are operated by other companies. Their results change with the query, the
          platform, personalization, location and time. We do not guarantee any specific ranking, placement, mention,
          citation, AI recommendation, traffic level, number of leads or revenue.
        </p>
        <p>
          Case studies describe results from specific campaigns run by our white-label fulfilment partner. They are not typical results and not a
          prediction of yours. Figures marked as samples, illustrations or calculator estimates are examples only.
          Customer reviews reflect each reviewer&rsquo;s own experience.
        </p>
      </>
    ),
  },
  {
    id: "free-tools",
    title: "Free audits, snapshots and the on-site assistant",
    body: (
      <>
        <p>
          Free audits and visibility snapshots are provided for general information. They reflect what could be
          observed at the time and may be incomplete. They are not professional, legal or financial advice.
        </p>
        <p>
          The on-site assistant is an AI tool. Its answers can be wrong or out of date and do not change these terms,
          our prices or any agreement. Confirm anything important with us directly.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>disrupt, overload or attempt to gain unauthorized access to the website or its systems;</li>
          <li>scrape or copy the website at scale, or use automated tools against our forms or assistant;</li>
          <li>submit false, misleading or unlawful information, or someone else&rsquo;s details without permission;</li>
          <li>use the website to send spam or malicious code;</li>
          <li>use the website in a way that breaks the law or infringes anyone&rsquo;s rights.</li>
        </ul>
        <p>We may limit or block access to protect the website and its users.</p>
      </>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <>
        <p>
          The website, its text, design, graphics, software and the {BRAND_NAME} name and logo belong to{" "}
          {BRAND_NAME} or its licensors. You may view and share pages for your own business evaluation. You may not
          copy, republish or build on them for commercial use without our written permission.
        </p>
        <p>
          Other companies&rsquo; names and marks, including Google, ChatGPT, Claude, Gemini, Perplexity, Meta and
          Stripe, belong to their owners. {BRAND_NAME} is not affiliated with or endorsed by them, and is not
          affiliated with other businesses that use a similar name.
        </p>
      </>
    ),
  },
  {
    id: "submissions",
    title: "Information you send us",
    body: (
      <p>
        You are responsible for the accuracy of what you submit and for having the right to share it. We handle
        personal information as described in our{" "}
        <Link href="/privacy" className={policyLink}>
          Privacy Policy
        </Link>
        . Please do not send confidential information until a service agreement is in place.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Other companies' websites and services",
    body: (
      <p>
        The website links to pages run by other companies, such as Stripe checkout, Google Calendar and Google Maps.
        We do not control those pages and are not responsible for their content, availability or practices. Their own
        terms apply.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimers",
    body: (
      <p>
        The website and its free tools are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the
        fullest extent the law allows, {BRAND_NAME} disclaims all warranties, express or implied, including
        merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the website
        will be uninterrupted, error-free or free of harmful components.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the fullest extent the law allows, {BRAND_NAME} is not liable for indirect, incidental, special,
        consequential or punitive damages, or for lost profits, revenue, data or goodwill, arising from your use of
        the website or reliance on its content. Nothing in these terms limits liability that cannot be limited by
        law. Liability for paid services is addressed in your service agreement.
      </p>
    ),
  },
  {
    id: "indemnity",
    title: "Your responsibility for misuse",
    body: (
      <p>
        If your breach of these terms or misuse of the website causes a claim against {BRAND_NAME}, you agree to
        cover the reasonable losses and costs that result, to the extent the law allows.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of the State of Utah, without regard to its conflict-of-law rules. Any
        dispute about the website will be brought in the state or federal courts located in Utah, unless the law
        where you live requires otherwise.
      </p>
    ),
  },
  {
    id: "general",
    title: "Changes and general terms",
    body: (
      <>
        <p>
          We may update these terms as the website and business change. We will change the date at the top when we
          do. Continued use of the website after a change means you accept the updated terms.
        </p>
        <p>
          If any part of these terms is found unenforceable, the rest stays in effect. Our not enforcing a term is
          not a waiver of it.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms: email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className={policyLink}>
          {CONTACT_EMAIL}
        </a>{" "}
        or call or text {PHONE_DISPLAY}.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <PolicyPage
      title="Terms of Use"
      updated="December 11, 2026"
      intro={
        <p>
          These terms cover use of this website. They are separate from the terms of a paid engagement, which are in
          our Service Terms and your signed agreement.
        </p>
      }
      sections={sections}
    />
  );
}
