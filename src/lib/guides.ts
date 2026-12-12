// Buyer guides (/guides/*). Each guide answers one question real buyers ask
// before hiring for SEO or AI search (validated in the 2026-12-08 keyword
// research). Rules: prices come from plans.ts, platform facts cite the
// platform's own documentation, and nothing here claims rankings, results,
// reviews or clients. Industry figures quoted from third parties are labelled
// as such. Update `updated` when a guide's content changes.

import { GEO_PRICE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import type { QA } from "@/lib/qa";
import { MORE_GUIDES } from "@/lib/guides-more";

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
const PERPLEXITY_BOTS = { label: "Perplexity: Perplexity crawlers", href: "https://docs.perplexity.ai/guides/bots" };
const BING_GUIDELINES = { label: "Bing Webmaster Guidelines", href: "https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a" };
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

const BASE_GUIDES: Guide[] = [
  {
    slug: "seo-cost",
    label: "SEO pricing in Utah",
    title: "How Much Does SEO Cost in Utah?",
    h1: "How much does SEO cost in Utah?",
    description:
      "What SEO, GEO and AEO cost for a Utah service business, what drives the price, what a monthly plan should include, and our published prices.",
    answer: `Many agencies quote custom retainers and do not publish prices. Our prices are public: SEO from ${fmtUsd(SEO_PRICES.local)} a month, GEO + AEO at ${fmtUsd(GEO_PRICE)} a month, and both together from ${fmtUsd(STACK_PRICES.local)} a month.`,
    updated: "2026-12-11",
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
        h: "What monthly SEO should include",
        p: ["Whoever you hire, a monthly SEO plan should name its deliverables. At a minimum, look for:"],
        list: [
          "A technical and on-page foundation, fixed before content work starts",
          "A stated number of new or substantially improved pages each month",
          "Local search work: Google Business Profile recommendations and citation research",
          "Structured data that matches what is visible on your pages",
          "A monthly report in plain language showing what was done and what was measured, with a call when you want one",
        ],
      },
      {
        h: "Is SEO worth paying for? How to judge it",
        p: [
          "Work out what one new customer is worth to you over a year. If a plan costs less than the profit from a few extra customers a year, the question becomes whether the agency can realistically deliver those customers in your market. Ask for examples of similar work and how they measure leads, not just rankings.",
          "For a trade where one job is worth thousands of dollars, a few extra customers a month can cover a plan. For a very low-value service, or a business that is already fully booked, SEO may not be the best use of money. Judge it over months, not weeks.",
        ],
      },
      {
        h: "How to measure SEO ROI",
        p: [
          "Track leads, not just traffic. Count calls, form submissions and bookings that come from organic search and the map results, note which turn into paying jobs, and compare the profit from those jobs with what you spend. Call tracking and a simple how did you hear about us question make the numbers more reliable.",
          "Give it time: most SEO work compounds over several months, so a single month says little.",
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
    updated: "2026-12-11",
    sections: [
      {
        h: "How ChatGPT finds businesses",
        p: [
          "When ChatGPT searches the web to answer a question, it relies on pages its search crawler can access and on other sources it finds about the business. OpenAI's documentation says sites that block its search crawler, OAI-SearchBot, will not be shown in ChatGPT search answers, though they can still appear as navigational links.",
          "Other assistants such as Gemini, Perplexity and Claude work in broadly similar ways: they favour sources they can read, that state facts clearly and that agree with each other.",
          "Showing up comes from being readable, relevant and corroborated by other trusted sources.",
        ],
      },
      {
        h: "Step 1: Check if AI can read your website",
        p: [
          "Check your robots.txt file and any firewall or bot-protection settings. OpenAI controls search (OAI-SearchBot) and model training (GPTBot) separately, so you can allow one and block the other. Blocking at the CDN or firewall level is easy to miss because it doesn't show up in robots.txt.",
          "Make sure your important content is in the page's HTML, not only loaded by JavaScript, because many AI crawlers don't run scripts. A quick test: view a page with JavaScript turned off. If the main text disappears, many AI crawlers won't see it either.",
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
          "Cover the questions buyers ask at every stage, from cost and timing to how to choose and what to expect, with one clear answer per page section.",
        ],
      },
      {
        h: "Step 4: Earn mentions beyond your own website",
        p: [
          "AI assistants cross-check what a business says about itself against other sources: business listings, review sites, local news, industry directories and community discussions. Genuine reviews, accurate listings and real coverage make a recommendation more likely. Fake reviews and bought links are risky and against most platforms' rules.",
        ],
      },
      {
        h: "Step 5: Test what AI assistants say about you",
        p: [
          "Start by asking ChatGPT directly what it knows about your business and who it would recommend for your service in your town, and note whether the facts are right.",
          "Answers vary from run to run and between assistants, so a single test proves little. Keep a fixed list of questions your customers ask, check them on a schedule in ChatGPT, Gemini, Perplexity and Google's AI answers, and record whether you are named, who is recommended instead and which pages are cited. The useful measure is your share of answers across that list, compared with competitors, and how it moves over months.",
        ],
      },
      {
        h: "Gemini and Copilot",
        p: [
          "Gemini draws largely on Google's index and Copilot on Bing's, so the foundations are a site both search engines index well, an accurate Google Business Profile and Bing Places listing, and the same business details everywhere. Submitting your sitemap in Google Search Console and Bing Webmaster Tools helps both.",
        ],
      },
      {
        h: "Example: getting a roofing company recommended by ChatGPT",
        p: [
          "A roofing company would start by checking that ChatGPT's crawler can read its site, then make sure its pages state plainly what it does (repairs, replacements, insurance work), where, and with which materials. It would answer the questions homeowners ask, such as signs of storm damage and how long a replacement takes, keep its Google profile and directory listings consistent, and ask every customer for a review.",
        ],
      },
      {
        h: "Example: getting a landscaping business found by AI",
        p: [
          "A landscaping business would describe its specialities plainly (design, xeriscaping, hardscaping, maintenance) and the towns it serves, show real projects with short descriptions, and answer seasonal questions such as when to plant or how much a new patio costs. Consistent listings and recent reviews give AI assistants something to confirm those facts against.",
        ],
      },
      {
        h: "Doing it yourself or hiring help",
        p: [
          "You can do much of this yourself with the steps above. If you'd rather have it done for you, look for an agency that offers GEO and AEO specifically, tests a fixed set of questions on a schedule, and reports what it actually measured. We offer GEO + AEO for Utah businesses from American Fork, and for businesses anywhere in the United States.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I block GPTBot?",
        a: "That is a business decision about model training. Blocking GPTBot does not stop ChatGPT search from showing your site; OAI-SearchBot is the crawler that matters for ChatGPT search, according to OpenAI's documentation.",
      },
      {
        q: "Does Google SEO help with ChatGPT?",
        a: "The foundations overlap: crawlable pages, clear content, accurate business information and a good reputation help in both. AI assistants also reward direct answers and consistent facts across many sources, which is what GEO and AEO focus on.",
      },
    ],
    sources: [OPENAI_BOTS, PERPLEXITY_BOTS, BING_GUIDELINES, GOOGLE_AI],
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
    updated: "2026-12-11",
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
        h: "Do you need SEO, GEO or both, and which comes first?",
        p: [
          "GEO doesn't replace SEO; it builds on it. If customers mostly find you on Google and Maps, start with SEO. If your SEO is already solid and you want AI assistants to describe you accurately, add GEO + AEO. If customers are also starting to ask ChatGPT, Gemini or Perplexity who to hire, you likely need both, and doing them together on one foundation avoids paying for the same groundwork twice.",
        ],
      },
      {
        h: "What is the difference between SEO and Google Ads?",
        p: [
          "Google Ads can show you in the sponsored results for as long as you keep paying for clicks. SEO earns unpaid visibility that builds over months and doesn't stop when the budget does. Ads are faster and easier to switch on and off; SEO is slower but tends to cost less per lead over time. Many businesses use both.",
        ],
      },
      {
        h: "How long do SEO and GEO take?",
        p: [
          "Technical fixes and Google Business Profile changes can show up within weeks once pages are recrawled. New content and authority usually take several months to build. GEO follows a similar curve, and AI answers can take time to reflect changes. Anyone who promises a fixed timeline or a guaranteed position is guessing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is GEO replacing SEO?",
        a: "No. Customers still use search engines, and AI assistants rely on many of the same signals. GEO extends SEO to new places customers ask for recommendations.",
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
    updated: "2026-12-11",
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
          "Being in the same county can make meetings easier, but SEO and AI search work is done online either way. What matters more is whether the agency understands how your customers search in your area and is honest about what it measures. Ask any agency, local or not, how it researches your specific towns and services. Rankings depend on your website, business information and reputation, not on where your agency sits.",
        ],
      },
      {
        h: "What good monthly work looks like",
        p: [
          "Expect a fixed foundation first (technical fixes, accurate business information, clear service pages), then a steady monthly rhythm: research what changed, prioritize, make approved improvements, and report what was done and measured. If nothing worthwhile changed in a month, a good agency says so rather than padding the report.",
        ],
      },
      {
        h: "How to choose a GEO agency",
        p: [
          "Ask the same questions as for SEO, plus: which AI assistants do you test, with which questions, and how often? Can you show the raw answers? Do you track citations of our pages, not just mentions? A sample report should list the questions tested, the assistants used, whether the business was named and which pages were cited. An agency that can't show what it measured is selling a promise.",
        ],
      },
      {
        h: "Comparing agencies that offer SEO and AI search together",
        p: [
          "Many agencies now offer AI search work alongside SEO, but packages vary a lot. Compare what is actually included each month. We offer SEO, GEO + AEO, and a Full Search Stack that combines both on one shared foundation, with prices published on our plans page.",
        ],
      },
      {
        h: "Choosing an agency that knows contractors",
        p: [
          "Look for an agency whose examples, case studies and content are about trades and home services, and that understands Google Business Profile rules for service-area businesses. Ask for examples from your trade, and check that any results they show are labelled with who did the work and when.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I sign a long-term SEO contract?",
        a: "Ask what the minimum term is and why. SEO compounds over months, but you should be able to see clear monthly work and reporting from the start.",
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

export const GUIDES: Guide[] = [...BASE_GUIDES, ...MORE_GUIDES];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
