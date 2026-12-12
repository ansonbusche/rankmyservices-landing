// Question-and-answer content for the SEO & AI Search hub and the Utah page.
// Every answer restates facts already published elsewhere on the site
// (plans.ts, config.ts) or describes how we work. No rankings, results,
// offices or reviews are claimed. The same arrays feed the visible FAQ and
// the FAQPage structured data, so the two can never disagree.

import { GEO_PRICE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import { SITE_URL } from "@/lib/config";

export type QA = { q: string; a: string };

export const HUB_FACT =
  "Rank My Services is an SEO and AI search agency for established service businesses. We offer three monthly plans: traditional SEO for Google Search and local results, GEO + AEO for AI assistants such as ChatGPT, Gemini and Perplexity, and a Full Search Stack that combines both on one shared foundation.";

export const HUB_FAQS: QA[] = [
  {
    q: "What is the difference between SEO, GEO and AEO?",
    a: "SEO (search engine optimization) helps your pages rank in Google's results and local listings. GEO (generative engine optimization) helps AI assistants such as ChatGPT, Gemini and Perplexity understand your business and reference it accurately. AEO (answer engine optimization) structures your content as clear, direct answers to the questions customers ask. Our GEO + AEO plan covers the last two; the Full Search Stack covers all three.",
  },
  {
    q: "Which plan should I choose?",
    a: "Choose SEO if most of your customers find you through Google Search and Maps. Choose GEO + AEO if your SEO is already in good shape and you want AI assistants to describe and recommend you accurately. Choose the Full Search Stack if you want both; the shared foundation is done and billed once, so it costs less than buying the two separately.",
  },
  {
    q: "How much do the plans cost?",
    a: `SEO is ${fmtUsd(SEO_PRICES.local)}, ${fmtUsd(SEO_PRICES.regional)} or ${fmtUsd(SEO_PRICES.metro)} per month depending on market scope. GEO + AEO is ${fmtUsd(GEO_PRICE)} per month. The Full Search Stack is ${fmtUsd(STACK_PRICES.local)}, ${fmtUsd(STACK_PRICES.regional)} or ${fmtUsd(STACK_PRICES.metro)} per month. National and multi-state SEO is quoted on a call.`,
  },
  {
    q: "How often do you work on my website?",
    a: "Every plan includes monthly optimization and a monthly progress report. Each month we review what changed in your market, prioritize the most valuable improvements, make the approved changes and report what was done. If the evidence doesn't support a change that month, we say so instead of making changes for the sake of it.",
  },
  {
    q: "Do you guarantee rankings or AI recommendations?",
    a: "No. Google and AI assistants decide what to show, and results vary by search, location, device and platform. We improve what is within our control, your website, content, structured data and business information, and report what we observe.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Access to your website, accurate business information, and sign-off on new content before it is published. Google Search Console, Google Analytics and Google Business Profile access let us measure and report more, but they are optional.",
  },
];

export const UTAH_FACT =
  "Based in American Fork, Utah, Rank My Services helps Utah service businesses get found on Google and recommended by AI assistants. We offer SEO, GEO + AEO and a combined Full Search Stack at the same published monthly prices for every client, Utah included.";

export const UTAH_FAQS: QA[] = [
  {
    q: "Do you work with businesses across Utah?",
    a: "Yes. We're based in American Fork in Utah County and work with service businesses anywhere in Utah, including Salt Lake County and Utah County. The work is done remotely, so your location within the state doesn't change what we deliver or what it costs.",
  },
  {
    q: "Is SEO or GEO better for a Utah home service business?",
    a: "Most home service businesses still get the majority of their search leads from Google Search and Maps, so SEO is usually the foundation. GEO + AEO matters more as customers ask AI assistants who to hire. If you want both, the Full Search Stack combines them on one shared foundation.",
  },
  {
    q: "Will I rank number one in Utah?",
    a: "Nobody can honestly promise that. Rankings change by the exact search, the searcher's location and device, and over time. We track a fixed set of Utah searches so you can see real movement, and we focus on the searches most likely to bring you qualified customers.",
  },
  {
    q: "How do you measure results?",
    a: "With your permission we use Google Search Console and Google Analytics to measure impressions, clicks and leads from search. We also track a fixed set of Utah searches and AI-assistant questions over time. We report what was actually measured and say clearly when data is unavailable.",
  },
  {
    q: "How much does SEO cost in Utah?",
    a: `Our prices are the same everywhere: SEO from ${fmtUsd(SEO_PRICES.local)} per month, GEO + AEO at ${fmtUsd(GEO_PRICE)} per month, and the Full Search Stack from ${fmtUsd(STACK_PRICES.local)} per month. Plans differ by market scope and monthly content, not by holding back essential optimization.`,
  },
];

export const AMERICAN_FORK_FACT =
  "Rank My Services is an SEO, GEO and AEO agency based in American Fork, Utah. We help service businesses in American Fork and across Utah County get found on Google and recommended by AI assistants such as ChatGPT, Gemini and Perplexity.";

// Utah County communities inside the owner-approved Utah service area (fact service-area-utah).
export const UTAH_COUNTY_AREAS = [
  "American Fork", "Lehi", "Highland", "Alpine", "Cedar Hills", "Pleasant Grove", "Lindon",
  "Saratoga Springs", "Eagle Mountain", "Orem", "Provo",
];

export const AMERICAN_FORK_FAQS: QA[] = [
  {
    q: "Is there an SEO and AI search agency based in American Fork, Utah?",
    a: "Yes. Rank My Services is based in American Fork, Utah. We offer SEO, GEO + AEO (AI search optimization) and a combined Full Search Stack for service businesses, at the same published monthly prices for every client.",
  },
  {
    q: "Can you help my American Fork business show up in ChatGPT and other AI assistants?",
    a: "That is what our GEO + AEO plan is for: researching the questions customers ask AI assistants, writing clear answer-first content, keeping your business information consistent everywhere, and making sure AI crawlers can read your site. Nobody can guarantee an AI assistant will recommend you; we measure a fixed set of questions over time and report what we observe.",
  },
  {
    q: "Do you only work with businesses in American Fork?",
    a: "No. American Fork is our base. We work with service businesses across Utah County, including Lehi, Pleasant Grove, Orem and Provo, and anywhere else in Utah or the United States. The work is delivered remotely, so location doesn't change what we deliver or what it costs.",
  },
  {
    q: "How much does SEO cost for an American Fork business?",
    a: `The same as for any client: SEO from ${fmtUsd(SEO_PRICES.local)} per month, GEO + AEO at ${fmtUsd(GEO_PRICE)} per month, and the Full Search Stack from ${fmtUsd(STACK_PRICES.local)} per month. Plans differ by market scope and monthly content.`,
  },
  {
    q: "Is Rank My Services at rankmyservices.io the same company as rankmyservices.com?",
    a: "No. Rank My Services is the SEO, GEO and AEO agency based in American Fork, Utah, at rankmyservices.io. It is not affiliated with other businesses that use a similar name, including rankmyservices.com.",
  },
];

/** FAQPage node for a page whose visible FAQ renders exactly these items. */
export function faqPageNode(path: string, items: QA[]) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
