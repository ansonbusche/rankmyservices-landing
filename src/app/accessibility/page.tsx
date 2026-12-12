import type { Metadata } from "next";
import { PolicyPage, policyLink, type PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/config";

// Accessibility statement. States the standard we work to, what was tested and
// what is still open. It makes no claim of legal compliance.

export const metadata: Metadata = pageMetadata({
  path: "/accessibility",
  title: "Accessibility Statement",
  description:
    "How Rank My Services works to make rankmyservices.io usable for everyone, the standard we test against, known limitations, and how to report a problem.",
});

const sections: PolicySection[] = [
  {
    id: "standard",
    title: "The standard we work to",
    body: (
      <p>
        We build and test this website against the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. That
        covers text alternatives, color contrast, keyboard use, visible focus, clear labels and errors on forms,
        headings and landmarks for screen readers, and pages that work when zoomed or viewed on a small screen.
      </p>
    ),
  },
  {
    id: "testing",
    title: "How we test",
    body: (
      <ul>
        <li>Automated testing of every page at desktop and phone sizes before each release.</li>
        <li>Keyboard-only checks of the menu, forms, chat assistant and expandable sections.</li>
        <li>Checks of the page structure that screen readers rely on: headings, landmarks, labels and names.</li>
        <li>Checks at 320 pixels wide and with reduced motion switched on.</li>
      </ul>
    ),
  },
  {
    id: "limits",
    title: "Known limitations",
    body: (
      <>
        <p>We know about these gaps and are working on them:</p>
        <ul>
          <li>Our overview videos do not have captions yet. The same information is in the text of the page.</li>
          <li>
            Case study sheets are images. Each has a text description with its main result; the full detail is
            available on request.
          </li>
          <li>
            Pages run by other companies that we link to, such as checkout, the booking calendar and maps, are
            outside our control.
          </li>
        </ul>
        <p>Automated and keyboard testing cannot find every barrier. If you hit one, please tell us.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Report a problem or ask for help",
    body: (
      <p>
        If any part of this website is hard to use, or you need information in another format, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className={policyLink}>
          {CONTACT_EMAIL}
        </a>{" "}
        or call or text {PHONE_DISPLAY}. Tell us the page and what happened. We reply within one business day and
        will work with you to get you what you need.
      </p>
    ),
  },
];

export default function AccessibilityStatement() {
  return (
    <PolicyPage
      title="Accessibility Statement"
      updated="December 15, 2026"
      intro={
        <p>
          {BRAND_NAME} wants everyone to be able to use this website, including people who use screen readers,
          keyboards, voice control or zoom.
        </p>
      }
      sections={sections}
    />
  );
}
