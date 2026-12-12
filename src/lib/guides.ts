// Buyer guides (/guides/*). Each guide answers one question real buyers ask
// before hiring for SEO or AI search (validated in the 2026-12-08 keyword
// research). Rules: prices come from plans.ts, platform facts cite the
// platform's own documentation, and nothing here claims rankings, results,
// reviews or clients. Industry figures quoted from third parties are labelled
// as such. Update `updated` when a guide's content changes.

import { GEO_PRICE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import type { QA } from "@/lib/qa";

export type GuideSection = { h: string; p: string[]; list?: string[] };
export type GuideSource = { label: string; href: string };

export type Guide = {
  slug: string;
  title: string; // <title> (layout appends the brand)
  h1: string;
  /** Card label on the /guides index (a topic, not a question). */
  label: string;
  description: string;
  /** Direct 1–2 sentence answer shown under the H1. */
  answer: string;
  updated: string;
  sections: GuideSection[];
  faqs: QA[];
  sources: GuideSource[];
  related: { label: string; href: string }[];
};

const OPENAI_BOTS = { label: "OpenAI: Overview of OpenAI crawlers", href: "https://developers.openai.com/api/docs/bots" };
const GOOGLE_AI = {
  label: "Google Search Central: AI features and your website",
  href: "https://developers.google.com/search/docs/appearance/ai-features",
};
const GOOGLE_HELPFUL = {
  label: "Google Search Central: Creating helpful, reliable, people-first content",
  href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
};
const GOOGLE_GBP = {
  label: "Google Business Profile: Guidelines for representing your business",
  href: "https://support.google.com/business/answer/3038177",
};

export const GUIDES: Guide[] = [
  {
    slug: "seo-cost",
    label: "SEO pricing in Utah",
    title: "How Much Does SEO Cost in Utah?",
    h1: "How much does SEO cost in Utah?",
    description:
      "What SEO, GEO and AEO cost for a Utah service business, what drives the price, what a monthly plan should include, and our published prices.",
    answer: `Most Utah agencies quote custom retainers, commonly between about $1,000 and $5,000 a month according to published agency guides. Our prices are public: SEO from ${fmtUsd(SEO_PRICES.local)} a month, GEO + AEO at ${fmtUsd(GEO_PRICE)} a month, and both together from ${fmtUsd(STACK_PRICES.local)} a month.`,
    updated: "2026-12-08",
    sections: [
      {
        h: "What drives the price of SEO",
        p: [
          "SEO pricing is mostly a question of how much work a market needs every month. Three things move it most: how competitive your searches are, how many markets you want to show up in, and how much new content you need.",
        ],
        list: [
          "Market scope: one town or county takes less work than several cities or a whole metro area.",
          "Competition: a roofer in a busy metro area competes with more established sites than a specialist in a smaller town.",
          "Content: new service, location and answer pages are where most monthly hours go.",
          "Starting point: a site with technical problems needs more foundation work up front.",
          "Channels: optimizing for AI assistants (GEO + AEO) as well as Google adds research and content work.",
        ],
      },
      {
        h: "Typical pricing models",
        p: [
          "Monthly retainers are the most common model for ongoing SEO, because rankings and AI visibility change every month and the work compounds. Hourly consulting suits a business with an in-house team that only needs direction. One-time projects, such as a site audit or a technical cleanup, fix a specific problem but don't keep you competitive afterwards.",
          "Be cautious of very low monthly prices with no clear list of deliverables. Ask what is done each month, who does it and how it is reported.",
        ],
      },
      {
        h: "Our published prices",
        p: [
          `SEO plans are ${fmtUsd(SEO_PRICES.local)} a month for one primary local market, ${fmtUsd(SEO_PRICES.regional)} for several local markets, and ${fmtUsd(SEO_PRICES.metro)} for competitive metro markets. GEO + AEO, for visibility in AI assistants such as ChatGPT, Gemini and Perplexity, is ${fmtUsd(GEO_PRICE)} a month. The Full Search Stack combines both on one shared foundation for ${fmtUsd(STACK_PRICES.local)}, ${fmtUsd(STACK_PRICES.regional)} or ${fmtUsd(STACK_PRICES.metro)} a month.`,
          "National and multi-state SEO is quoted on a call. Every plan includes monthly optimization and a monthly progress report, and the price is the same whether you are in Utah or anywhere else in the United States.",
        ],
      },
      {
        h: "What a monthly plan should include",
        p: ["Whoever you hire, a monthly SEO plan should name its deliverables. At a minimum, look for:"],
        list: [
          "A technical and on-page foundation, fixed before content work starts",
          "A stated number of new or substantially improved pages each month",
          "Local search work: Google Business Profile recommendations and citation research",
          "Structured data that matches what is visible on your pages",
          "A monthly report showing what was done and what was measured",
        ],
      },
      {
        h: "How to judge whether it's worth it",
        p: [
          "Work out what one new customer is worth to you over a year. If a plan costs less than the profit from a few extra customers a year, the question becomes whether the agency can realistically deliver those customers in your market. Ask for examples of similar work and how they measure leads, not just rankings.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is cheap SEO worth it?",
        a: "Sometimes, if the deliverables are clear. The risk with very low prices is work that isn't done or is done badly, such as thin pages or spammy links, which can take time and money to undo. Compare what is included each month, not just the price.",
      },
      {
        q: "How long does it take to see results from SEO?",
        a: "It depends on your market and starting point. Technical fixes can be picked up as soon as pages are recrawled, while new content and local visibility usually build over several months. Anyone promising a fixed timeline or a guaranteed ranking is guessing.",
      },
      {
        q: "Does GEO cost extra on top of SEO?",
        a: `GEO + AEO is a separate ${fmtUsd(GEO_PRICE)} monthly plan. If you want both, the Full Search Stack combines them on one foundation and costs less than buying the two separately.`,
      },
    ],
    sources: [GOOGLE_HELPFUL],
    related: [
      { label: "Compare all plans and prices", href: "/services/search-optimization" },
      { label: "How to choose an SEO agency", href: "/guides/how-to-choose-an-seo-agency" },
      { label: "SEO, GEO and AEO in Utah", href: "/utah" },
    ],
  },
  {
    slug: "chatgpt-visibility",
    label: "Getting recommended by ChatGPT",
    title: "How to Get Your Business Recommended by ChatGPT",
    h1: "How to get your business recommended by ChatGPT",
    description:
      "How ChatGPT and other AI assistants find and describe local service businesses, and the practical steps that make your business easier to recommend.",
    answer:
      "You can't pay ChatGPT to recommend you. What you can do is make sure its search crawler can read your site, describe your business in plain, consistent facts, answer customers' real questions on your pages, and earn mentions on the third-party sites AI assistants draw on.",
    updated: "2026-12-08",
    sections: [
      {
        h: "How ChatGPT finds businesses",
        p: [
          "When ChatGPT searches the web to answer a question, it relies on pages its search crawler can access and on other sources it finds about the business. OpenAI's documentation says sites that block its search crawler, OAI-SearchBot, will not be shown in ChatGPT search answers, though they can still appear as navigational links.",
          "Other assistants such as Gemini, Perplexity and Claude work in broadly similar ways: they favour sources they can read, that state facts clearly and that agree with each other.",
        ],
      },
      {
        h: "Step 1: Let AI search crawlers read your site",
        p: [
          "Check your robots.txt file and any firewall or bot-protection settings. OpenAI controls search (OAI-SearchBot) and model training (GPTBot) separately, so you can allow one and block the other. Blocking at the CDN or firewall level is easy to miss because it doesn't show up in robots.txt.",
          "Make sure your important content is in the page's HTML, not only loaded by JavaScript, because many AI crawlers don't run scripts.",
        ],
      },
      {
        h: "Step 2: State plain facts about your business",
        p: [
          "Put a short, quotable description near the top of your key pages: what you do, who you do it for and where. Use the same business name, phone number and service area everywhere. Structured data (schema markup) that matches the visible page helps machines read those facts without guessing.",
        ],
      },
      {
        h: "Step 3: Answer the questions customers actually ask",
        p: [
          "People ask AI assistants full questions, such as how much a service costs, how long it takes or who is good near them. Give each important service its own page with direct answers to those questions. Clear headings and short, specific answers are easier for AI systems to quote accurately.",
        ],
      },
      {
        h: "Step 4: Earn mentions beyond your own website",
        p: [
          "AI assistants cross-check what a business says about itself against other sources: business listings, review sites, local news, industry directories and community discussions. Genuine reviews, accurate listings and real coverage make a recommendation more likely. Fake reviews and bought links are risky and against most platforms' rules.",
        ],
      },
      {
        h: "Step 5: Test regularly, with the same questions",
        p: [
          "Answers vary from run to run and between assistants, so a single test proves little. Keep a fixed list of questions your customers ask, check them on a schedule and note who is recommended and which sources are cited. Treat changes over months as the signal, not any single answer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I pay to be recommended by ChatGPT?",
        a: "No. There is no paid placement inside ChatGPT's answers that guarantees a recommendation. Visibility comes from being readable, clear and well corroborated across the web.",
      },
      {
        q: "Should I block GPTBot?",
        a: "That is a business decision about model training. Blocking GPTBot does not stop ChatGPT search from showing your site; OAI-SearchBot is the crawler that matters for ChatGPT search, according to OpenAI's documentation.",
      },
      {
        q: "Does Google SEO help with ChatGPT?",
        a: "The foundations overlap: crawlable pages, clear content, accurate business information and a good reputation help in both. AI assistants also reward direct answers and consistent facts across many sources, which is what GEO and AEO focus on.",
      },
      {
        q: "How do I know if ChatGPT mentions my business?",
        a: "Ask it the questions your customers would ask, with and without your town or county, and note whether you are named and which sources it cites. Repeat the same questions over time, because answers change between runs.",
      },
    ],
    sources: [OPENAI_BOTS, GOOGLE_AI],
    related: [
      { label: "GEO + AEO service", href: "/services/geo" },
      { label: "SEO vs GEO vs AEO", href: "/guides/seo-vs-geo-vs-aeo" },
      { label: "SEO, GEO and AEO in Utah", href: "/utah" },
    ],
  },
  {
    slug: "seo-vs-geo-vs-aeo",
    label: "SEO, GEO and AEO compared",
    title: "SEO vs GEO vs AEO: What's the Difference?",
    h1: "SEO vs GEO vs AEO: what's the difference?",
    description:
      "SEO, GEO and AEO explained in plain English for service businesses: what each one targets, how they overlap, and which one to start with.",
    answer:
      "SEO helps your pages rank in Google and local results. AEO structures your content as direct answers to customers' questions. GEO helps AI assistants such as ChatGPT, Gemini and Perplexity understand, trust and mention your business. They share one foundation: a fast, crawlable site with clear, accurate content.",
    updated: "2026-12-08",
    sections: [
      {
        h: "SEO: search engine optimization",
        p: [
          "SEO is the work of earning visibility in Google's and Bing's results and in local map listings. It covers technical health, page content, local search signals such as your Google Business Profile, and the reputation your site earns from other sites. Success is measured in rankings, impressions, clicks and the calls and form fills that follow.",
        ],
      },
      {
        h: "AEO: answer engine optimization",
        p: [
          "AEO focuses on being the answer: in featured snippets, People Also Ask boxes, voice assistants and AI summaries. In practice it means answering specific questions directly and early on the page, using clear headings, and marking up questions and answers so machines can read them.",
        ],
      },
      {
        h: "GEO: generative engine optimization",
        p: [
          "GEO is about how AI assistants describe and recommend businesses. It covers whether AI crawlers can access your site, whether your business facts are stated clearly and consistently, and whether other sources corroborate them. The term comes from academic research on how generative search engines choose sources.",
        ],
      },
      {
        h: "How they overlap",
        p: [
          "Google says there are no extra technical requirements to appear in its AI Overviews beyond being indexed and eligible for a snippet, so good SEO is the base for AI visibility in Google too. Assistants outside Google add their own crawlers and sources, which is why GEO adds crawler access, entity consistency and off-site corroboration on top.",
        ],
        list: [
          "Shared: crawlable, fast pages; accurate business information; helpful content",
          "More SEO: local rankings, Google Business Profile, links and on-page targeting",
          "More AEO: direct answers, question-led headings, FAQ structure",
          "More GEO: AI crawler access, consistent entity facts, mentions on other sites",
        ],
      },
      {
        h: "Which should you start with?",
        p: [
          "If customers mostly find you on Google and Maps, start with SEO. If your SEO is already solid and you want AI assistants to describe you accurately, add GEO + AEO. If you want both, doing them together on one foundation avoids paying for the same groundwork twice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is GEO replacing SEO?",
        a: "No. Search engines still send most website visits for most service businesses, and AI assistants rely on many of the same signals. GEO extends SEO to new places customers ask for recommendations.",
      },
      {
        q: "Is AEO the same as GEO?",
        a: "They overlap. AEO is about structuring content as direct answers; GEO is about how AI assistants understand, trust and mention your business overall. Our GEO + AEO plan covers both.",
      },
      {
        q: "Do I need special schema for AI Overviews?",
        a: "Google says no special markup is required. Structured data still helps any system read your business facts, as long as it matches what is visible on the page.",
      },
    ],
    sources: [GOOGLE_AI, OPENAI_BOTS],
    related: [
      { label: "SEO service", href: "/services/seo" },
      { label: "GEO + AEO service", href: "/services/geo" },
      { label: "Compare plans", href: "/services/search-optimization" },
    ],
  },
  {
    slug: "how-to-choose-an-seo-agency",
    label: "Choosing an SEO agency",
    title: "How to Choose an SEO Agency in Utah",
    h1: "How to choose an SEO agency in Utah",
    description:
      "Questions to ask, red flags to avoid and what good monthly SEO and AI search work looks like, for Utah service businesses hiring an agency.",
    answer:
      "Choose an agency that names its monthly deliverables, explains how it measures leads rather than just rankings, publishes or clearly quotes its prices, owns up to what it can't guarantee, and lets you own your website, accounts and data.",
    updated: "2026-12-08",
    sections: [
      {
        h: "Questions to ask before you hire",
        p: ["Good agencies are happy to answer these in writing:"],
        list: [
          "What exactly will you do each month, and how many pages will you create or improve?",
          "Who does the work, and will I approve content before it goes live?",
          "How will you measure calls, forms and booked jobs, not just rankings?",
          "What do you need access to, and do I keep ownership of everything?",
          "Can I see work you've done for a business like mine, with the client's permission?",
          "How do you handle AI assistants such as ChatGPT and Google's AI Overviews?",
        ],
      },
      {
        h: "Red flags",
        p: ["Be wary of any agency that:"],
        list: [
          "Guarantees #1 rankings or a fixed number of leads",
          "Won't say what it does each month",
          "Builds near-identical pages for dozens of cities you don't really serve",
          "Writes or buys reviews, or buys links in bulk",
          "Keeps your website, Google Business Profile or analytics in its own name",
        ],
      },
      {
        h: "Local agency or remote?",
        p: [
          "Being in the same county can make meetings easier, but SEO and AI search work is done online either way. What matters more is whether the agency understands how your customers search in your area and is honest about what it measures. Ask any agency, local or not, how it researches your specific towns and services.",
        ],
      },
      {
        h: "What good monthly work looks like",
        p: [
          "Expect a fixed foundation first (technical fixes, accurate business information, clear service pages), then a steady monthly rhythm: research what changed, prioritize, make approved improvements, and report what was done and measured. If nothing worthwhile changed in a month, a good agency says so rather than padding the report.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I sign a long-term SEO contract?",
        a: "Ask what the minimum term is and why. SEO compounds over months, but you should be able to see clear monthly work and reporting from the start.",
      },
      {
        q: "Do I need a Utah-based agency to rank in Utah?",
        a: "No. Rankings depend on your website, your business information and your reputation, not on where your agency sits. Local knowledge helps, so ask how the agency researches your market.",
      },
      {
        q: "What should an SEO report include?",
        a: "Work completed, changes in impressions, clicks and leads where tracking is set up, the searches being tracked, what is planned next, and any data that couldn't be measured.",
      },
    ],
    sources: [GOOGLE_HELPFUL, GOOGLE_GBP],
    related: [
      { label: "How much SEO costs in Utah", href: "/guides/seo-cost" },
      { label: "About Rank My Services", href: "/about" },
      { label: "SEO, GEO and AEO in Utah", href: "/utah" },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
