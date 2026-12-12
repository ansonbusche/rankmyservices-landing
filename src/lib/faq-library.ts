// Reusable FAQ and sales-objection library (owner-supplied questions, 2026-12-11).
// These are recommended questions and anticipated objections, not a record of
// what individual customers have asked. One source for the website, sales calls
// and outreach: docs/sales/FAQ-OBJECTION-LIBRARY.md is generated from this file.
//
// Rules for every answer: answer in the first sentence, plain English, no
// guaranteed rankings, AI recommendations, timelines, traffic or revenue, and
// nothing that conflicts with /service-terms.

import type { QA } from "@/lib/qa";

export type LibraryQA = QA & {
  id: number;
  group: "basics" | "objections";
  /** Optional internal link shown under the answer. */
  link?: { label: string; href: string };
};

export const FAQ_LIBRARY: LibraryQA[] = [
  {
    id: 1,
    group: "basics",
    q: "Why do I need GEO if I already have SEO?",
    a: "SEO and GEO cover two different ways customers find you. SEO helps your pages rank in Google's results and local listings. GEO helps AI assistants such as ChatGPT, Gemini and Perplexity understand your business, cite it and recommend it. Many customers now use both, so the two work together.",
    link: { label: "SEO vs GEO vs AEO, explained", href: "/guides/seo-vs-geo-vs-aeo" },
  },
  {
    id: 2,
    group: "basics",
    q: "I already have an SEO company. Why would I need Rank My Services?",
    a: "You may not need to replace them. Rank My Services can work alongside an existing SEO company. We check how your business appears in AI search, show you where the gaps are, and cover work that traditional SEO services often leave out, such as GEO and AEO.",
    link: { label: "GEO + AEO plan", href: "/services/geo" },
  },
  {
    id: 3,
    group: "basics",
    q: "How long until I see results?",
    a: "Some changes show quickly and others take months. Technical fixes can be picked up as soon as search engines recrawl your pages. Changes in search visibility, AI recommendations, traffic and enquiries build over several months and depend on your market and starting point. We do not promise a fixed timeline.",
  },
  {
    id: 4,
    group: "basics",
    q: "Can you guarantee that my business shows up on ChatGPT?",
    a: "No. Nobody can control what ChatGPT or any other AI platform answers. What Rank My Services can do is improve the things that support being found: accurate business information, clear and useful content, authority, and a website that AI tools can read.",
  },
  {
    id: 5,
    group: "basics",
    q: "Do I need a completely new website?",
    a: "Not necessarily. If your current website has a sound foundation, we optimize it as it is. We recommend a rebuild only when the existing site holds the work back, and only with your agreement.",
  },
  {
    id: 6,
    group: "basics",
    q: "Will you change how my website looks?",
    a: "Only if you want us to. We can keep your branding and design and improve the code, content and structure underneath. A redesign happens only when it is appropriate and you have agreed to it.",
  },
  {
    id: 7,
    group: "basics",
    q: "What am I paying for every month?",
    a: "You are paying for ongoing work, not a one-time setup. Depending on your plan, each month covers keyword research, a fresh look at competitors, SEO improvements, AI visibility checks, content updates, authority research, technical monitoring and a report.",
    link: { label: "What each plan includes", href: "/services/search-optimization" },
  },
  {
    id: 8,
    group: "basics",
    q: "How do I know whether your services are working?",
    a: "We report on things you can check. Where tracking is in place, that includes search impressions and clicks, keyword visibility, AI mentions and citations, visibility by area, referral traffic and enquiries. Each report also lists the work completed that month.",
  },
  {
    id: 9,
    group: "basics",
    q: "Can't I just use ChatGPT to do this myself?",
    a: "You can use ChatGPT for ideas, but asking a chatbot is not the same as doing the work. Rank My Services combines research, competitor analysis, technical changes to your website, structured data, monitoring and checking of every change. Our own software supports that process; it does not replace the implementation.",
  },
  {
    id: 10,
    group: "basics",
    q: "What makes Rank My Services different from a traditional SEO agency?",
    a: "Rank My Services handles SEO, GEO, AEO, local search and the technical website work as one program, instead of treating AI search as an add-on. One team plans it, builds it and reports on it each month.",
    link: { label: "About Rank My Services", href: "/about" },
  },
  {
    id: 11,
    group: "basics",
    q: "Will AI eventually replace Google?",
    a: "Nobody knows, and you do not need to bet on either. Search habits are changing, and customers now use both Google and AI assistants. A business is safest when it can be found in both.",
  },
  {
    id: 12,
    group: "basics",
    q: "Do you work with businesses in my industry?",
    a: "Most likely, yes. We work with established service businesses, and every strategy is built around your services, customers, location, competition and the searches people actually make. On a first call we will tell you plainly if we are not a fit.",
  },
  {
    id: 13,
    group: "basics",
    q: "Do I own my website if I cancel?",
    a: "Yes. You keep your original business content, your branding and the agreed website deliverables once they are paid in full. Rank My Services keeps its own software, tools and frameworks. Hosting, licences and any transfer are set out in your service agreement.",
    link: { label: "Service terms and cancellation", href: "/service-terms" },
  },
  {
    id: 14,
    group: "basics",
    q: "Are your SEO techniques safe?",
    a: "Yes. We use legitimate, sustainable methods. We do not use fake reviews, spam backlinks, private blog networks or deceptive content, because those put your business at risk.",
  },
  {
    id: 15,
    group: "basics",
    q: "Why can't I just pay for a one-time optimization?",
    a: "A one-time optimization gives you a stronger foundation, and it has value. But competitors, customer behaviour and search platforms keep changing. Ongoing work keeps your content current and responds to those changes.",
  },
  {
    id: 16,
    group: "objections",
    q: "Can't I just use an AI website builder like Wix or Squarespace?",
    a: "A website builder can produce a good-looking site. Looks alone do not make a site easy to find, competitive in search, readable by AI tools or good at turning visitors into enquiries. If your current platform is technically suitable, we can work with it.",
  },
  {
    id: 17,
    group: "objections",
    q: "Why should I pay you instead of hiring a cheaper freelancer?",
    a: "It depends on what you need. A freelancer can be a good choice for a single task. Rank My Services manages a coordinated program: research, technical implementation, checking, reporting and ongoing support under one plan.",
  },
  {
    id: 18,
    group: "objections",
    q: "Most of my customers come from referrals. Why do I need SEO or GEO?",
    a: "Referrals and search work together. People who are referred to you often look you up before they call, and what they find helps them decide. Being visible online also brings enquiries from people who have not heard of you yet.",
  },
  {
    id: 19,
    group: "objections",
    q: "I already run Google Ads or Facebook Ads. Why would I need this?",
    a: "Paid ads and organic visibility do different jobs. Ads bring traffic while you pay for them. Organic search and AI visibility build a second source of customers alongside them. We do not promise that organic work will replace your ad spend.",
  },
  {
    id: 20,
    group: "objections",
    q: "My business is already ranking well on Google. What else can you improve?",
    a: "Ranking well for some searches rarely means ranking for all of them. Your current rankings may not cover every service, area, question or AI platform. We look for the gaps, watch your competitors and help protect the visibility you already have.",
  },
  {
    id: 21,
    group: "objections",
    q: "What happens if I stop paying for SEO or GEO?",
    a: "The improvements already made stay in place and can keep their value. What stops is the ongoing work: monitoring, maintenance, new content, competitor research and further optimization. We do not undo completed work.",
    link: { label: "Service terms and cancellation", href: "/service-terms" },
  },
  {
    id: 22,
    group: "objections",
    q: "Can you help if my competitors have been around much longer than I have?",
    a: "Yes, though it takes time. Older competitors often have more reviews, links and history. We find the gaps they have left and build an evidence-based plan to improve your position step by step.",
  },
  {
    id: 23,
    group: "objections",
    q: "How much time will I personally need to spend on this?",
    a: "Very little. We handle the research, implementation, monitoring and reporting. We need accurate business information from you, access to your website, and your approval on new content.",
  },
  {
    id: 24,
    group: "objections",
    q: "Will AI-generated content hurt my Google rankings?",
    a: "Not because AI was involved. Google judges whether content is helpful, accurate and original, not how it was produced. We do not publish mass-produced, low-value pages. Content is checked for accuracy and written to be useful to your customers.",
  },
  {
    id: 25,
    group: "objections",
    q: "How do I know you aren't just running automated reports and charging me every month?",
    a: "Ask to see the work. Monitoring is only one part of what we do. Each month Rank My Services identifies opportunities, makes the agreed changes, checks the result and documents it. Your report shows what was researched, what was changed, what was measured and what is planned next.",
  },
];

/** Pick library entries by number, in the order given. */
export const libraryQa = (...ids: number[]): LibraryQA[] =>
  ids.map((id) => FAQ_LIBRARY.find((f) => f.id === id)).filter((f): f is LibraryQA => Boolean(f));

// Where each question appears besides /faq. A question sits on one service
// page at most, so the same answer is not repeated across the site.
export const LIBRARY_BY_PAGE = {
  seo: [2, 20, 14, 24],
  geo: [1, 9, 11],
  "google-ads": [19],
  "meta-ads": [18],
  hub: [7, 15, 21, 13],
} as const;

// Already answered by the homepage FAQ (faq-data.ts), so not repeated on /faq.
export const COVERED_ELSEWHERE = [3, 4];
