import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage, policyLink, type PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/config";

// Drafted from what the site and business actually do (forms, chat, analytics
// loader, funnel pixel, booking, checkout). Not legal advice: the owner or
// their adviser approves the wording before it is published.

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description:
    "How Rank My Services collects, uses, shares and protects personal information from website visitors, enquirers and clients, and the choices you have.",
});

const Mail = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className={policyLink}>
    {CONTACT_EMAIL}
  </a>
);

const sections: PolicySection[] = [
  {
    id: "scope",
    title: "Who we are and what this policy covers",
    body: (
      <>
        <p>
          {BRAND_NAME} is an SEO, GEO and AEO agency based in American Fork, Utah. In this policy, &ldquo;we&rdquo;,
          &ldquo;us&rdquo; and &ldquo;our&rdquo; mean {BRAND_NAME}.
        </p>
        <p>
          This policy covers personal information we handle through rankmyservices.io, through our forms, on-site
          assistant, calls, texts and emails, and while providing services to clients. It also covers the free
          visibility audit pages reached from our ads; the{" "}
          <a href="#free-audit" className={policyLink}>
            free audit pages section
          </a>{" "}
          explains what is different there.
        </p>
        <p>
          It does not cover websites or services run by other companies, including the search engines and AI
          platforms we help clients appear on.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    title: "Information we collect",
    body: (
      <>
        <p>
          <strong>Information you give us.</strong> When you send a form, book a call, call, text, or email us, we
          collect what you provide. This is typically your name, email address, phone number, business name, business
          website, what you want help with, how you would like to be contacted, how you heard about us, and anything
          you write in a message.
        </p>
        <p>
          <strong>Information from clients.</strong> If you become a client, we also handle the business information,
          website access, account access and performance data needed to deliver the service, and billing details
          needed to invoice you. Card payments are processed by Stripe; we do not receive or store full card numbers.
        </p>
        <p>
          <strong>Information collected automatically.</strong> Our hosting provider records standard server logs,
          such as IP address, browser type, the page requested and the time. When analytics is switched on, we also
          collect usage information such as pages viewed, approximate location derived from IP address, device and
          browser type, the site that referred you, and taps on call, text, email, booking and form buttons.
        </p>
        <p>
          <strong>On-site assistant.</strong> If you use the chat assistant, we process the questions you type in
          order to answer them. Please do not enter personal or confidential information there.
        </p>
        <p>
          <strong>Information from others.</strong> We may receive information about your business from public
          sources, such as your website, business listings and search results, when preparing an audit or proposal.
        </p>
        <p>We do not knowingly collect sensitive personal information, and we ask you not to send it to us.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use information",
    body: (
      <ul>
        <li>To reply to enquiries, prepare audits and proposals, and schedule and hold calls.</li>
        <li>To deliver, report on and bill for the services a client has agreed to.</li>
        <li>To contact you about your enquiry or account by the method you chose.</li>
        <li>To operate, secure, troubleshoot and improve this website.</li>
        <li>To measure which pages and channels lead to enquiries.</li>
        <li>To keep business, tax and accounting records, and to meet legal obligations.</li>
        <li>To prevent spam, fraud and misuse of our forms and assistant.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    body: (
      <>
        <p>
          <strong>We do not sell personal information.</strong> We do not share it with other companies for their own
          marketing.
        </p>
        <p>We share information only with service providers that help us run the website and the business:</p>
        <ul>
          <li>
            <strong>Netlify</strong> hosts the website and stores form submissions.
          </li>
          <li>
            <strong>Google</strong> provides analytics (when switched on), the booking calendar and video meetings,
            and email.
          </li>
          <li>
            <strong>Anthropic</strong> provides the AI model that writes the on-site assistant&rsquo;s answers.
          </li>
          <li>
            <strong>Stripe</strong> processes plan payments on its own checkout pages.
          </li>
          <li>
            <strong>Meta</strong> receives advertising measurement data from the free visibility audit pages only, as
            described in the free audit pages section below.
          </li>
        </ul>
        <p>
          These providers process information under their own terms and privacy policies. We may also disclose
          information when the law requires it, to protect our rights or the safety of others, or as part of a
          merger, sale or transfer of the business, in which case this policy continues to apply to the information
          transferred.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and measurement",
    body: (
      <>
        <p>
          Our{" "}
          <Link href="/cookie-policy" className={policyLink}>
            Cookie Policy
          </Link>{" "}
          lists the cookies and browser storage this website uses and includes a switch to turn measurement off. We
          honor the Global Privacy Control browser signal: when your browser sends it, analytics and advertising
          measurement stay off.
        </p>
      </>
    ),
  },
  {
    id: "free-audit",
    title: "Free visibility audit pages and Meta ad measurement",
    body: (
      <>
        <p>
          Our Facebook and Instagram ads lead to separate free visibility audit pages. When you request an audit
          there, we collect your name, business name, website, industry, city and state, email, phone number, your
          role in the business and, if you choose, what you would most like to improve. We also record which ad or
          link brought you there, such as the campaign name. We use this to prepare your audit, schedule and hold your
          consultation, and contact you about your request. Submissions are stored with our website host, Netlify. If
          you book a consultation, Google Calendar creates the event and sends you the invitation.
        </p>
        <p>
          Those pages use the Meta Pixel and Meta&rsquo;s Conversions API to measure whether our ads lead to audit
          requests and booked consultations. This can include page views, the fact that a request or booking was
          completed, browser and device information, your IP address, Meta cookie identifiers (_fbp and _fbc), the
          page address including any ad tracking parameters, an internal reference number for your request, and your
          email, phone number, name, city and state in hashed form (turned into a one-way code) so Meta can match the
          event to an ad. We do not send your business details or form answers to Meta.
        </p>
        <p>
          You can turn this off with the &ldquo;Opt out of ad measurement&rdquo; link at the bottom of those pages or
          the switch in our{" "}
          <Link href="/cookie-policy" className={policyLink}>
            Cookie Policy
          </Link>
          , and we honor the Global Privacy Control browser signal. You can also manage ad preferences in your Meta
          account settings. To request an audit, you agree that we may contact you by phone, text or email about your
          audit request and consultation only; reply STOP to any text to stop texts.
        </p>
      </>
    ),
  },
  {
    id: "contact-consent",
    title: "Calls, texts and email",
    body: (
      <>
        <p>
          On our main website forms, if you tick the optional box, you agree that we may call or text you at the number
          you gave about your enquiry. On those forms the box is never required. The free audit pages work differently,
          as described above. Message frequency varies, and message and data
          rates may apply. Reply STOP to any text to opt out, or HELP for help.
        </p>
        <p>
          We do not share phone numbers or text-message consent with other companies for their marketing. Sending a
          form does not sign you up for marketing emails. If we email you, you can ask us to stop at any time.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: (
      <p>
        We keep personal information for as long as it is needed for the purpose it was collected for: to answer an
        enquiry, to deliver services, and to keep reasonable business, tax and accounting records. When it is no
        longer needed, we delete it or remove the details that identify you. You can ask us to delete your
        information sooner, as described below.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect information",
    body: (
      <p>
        We use reasonable technical and organizational measures to protect personal information. These include
        encrypted connections (HTTPS) across the website, access limited to the people who need it, credentials kept
        outside the website&rsquo;s code, and rate limits on our forms and assistant. No method of transmission or
        storage is completely secure, and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your choices and rights",
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what personal information we hold about you and give you a copy;</li>
          <li>correct information that is wrong;</li>
          <li>delete your information;</li>
          <li>stop calling, texting or emailing you;</li>
          <li>turn off analytics and advertising measurement for your browser.</li>
        </ul>
        <p>
          Depending on where you live, state privacy laws may give you these and other rights, including the right to
          opt out of the sale of personal information or its use for targeted advertising, and the right to appeal a
          decision we make about your request. We extend these choices to everyone, wherever they live.
        </p>
        <p>
          To make a request, email <Mail /> or call or text {PHONE_DISPLAY}. We may need to confirm your identity
          before acting, and we aim to respond within 45 days. We will not treat you differently for making a
          request. If we decline a request, you can reply to ask us to review that decision.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This website and our services are for businesses. They are not directed to children, and we do not knowingly
        collect personal information from anyone under 16. If you believe a child has sent us information, contact us
        and we will delete it.
      </p>
    ),
  },
  {
    id: "location",
    title: "Where information is processed",
    body: (
      <p>
        We are based in the United States, and our service providers process information in the United States and
        other countries where they operate. If you contact us from outside the United States, your information will
        be processed in the United States.
      </p>
    ),
  },
  {
    id: "links",
    title: "Other websites and AI platforms",
    body: (
      <p>
        This website links to other companies&rsquo; pages, such as Stripe checkout, Google Calendar and Google Maps.
        Their own privacy policies apply there. We do not control how ChatGPT, Claude, Gemini, Perplexity or other AI
        platforms process information when they generate answers; our services analyze their public outputs.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        When our practices change, we update this policy and the date at the top. If a change is significant, we will
        say so on this page.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions or requests about privacy: email <Mail /> or call or text {PHONE_DISPLAY}. {BRAND_NAME}, American
        Fork, Utah.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy Policy"
      updated="December 11, 2026"
      intro={
        <p>
          This policy explains what personal information {BRAND_NAME} collects, why, who we share it with and the
          choices you have. In short: we collect what you send us and basic usage data, we use it to reply to you and
          run our services, we do not sell it, and you can ask us to correct or delete it at any time.
        </p>
      }
      sections={sections}
    />
  );
}
