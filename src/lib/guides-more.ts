// Buyer guides added 2026-12-11 from the keyword research questions (seo_keywords evidence, 2026-12-08).
// Same rules as guides.ts: prices come from plans.ts, platform facts point to the platform's own
// documentation, and nothing here claims rankings, results, reviews or clients.

import { GEO_PRICE, SEO_PRICES, STACK_PRICES, fmtUsd } from "@/lib/plans";
import type { Guide } from "@/lib/guides";

const GOOGLE_STARTER = {
  label: "Google Search Central: SEO Starter Guide",
  href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
};
const GOOGLE_LOCAL = {
  label: "Google Business Profile Help: Tips to improve your local ranking on Google",
  href: "https://support.google.com/business/answer/7091",
};
const GOOGLE_INDEXING = {
  label: "Search Console Help: Page indexing report",
  href: "https://support.google.com/webmasters/answer/7440203",
};
const GOOGLE_DROPS = {
  label: "Google Search Central: Debugging drops in Google Search traffic",
  href: "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops",
};
const GOOGLE_SPAM = {
  label: "Google Search Central: Spam policies for Google web search",
  href: "https://developers.google.com/search/docs/essentials/spam-policies",
};
const OPENAI_BOTS = { label: "OpenAI: Overview of OpenAI crawlers", href: "https://developers.openai.com/api/docs/bots" };

const local = fmtUsd(SEO_PRICES.local);
const regional = fmtUsd(SEO_PRICES.regional);
const metro = fmtUsd(SEO_PRICES.metro);
const geo = fmtUsd(GEO_PRICE);
const stack = fmtUsd(STACK_PRICES.local);

const PRICE_NOTE = `Our prices don't change by trade. They depend on how many markets you want to show up in: SEO is ${local} a month for one local market, ${regional} for several and ${metro} for a competitive metro area, GEO + AEO is ${geo}, and both together start at ${stack}.`;

export const MORE_GUIDES: Guide[] = [
  {
    slug: "seo-for-home-service-trades",
    label: "SEO and AI search by trade",
    title: "SEO and AI Search for Home Service Trades",
    h1: "SEO and AI search for home service trades: costs and leads by trade",
    description:
      "How roofers, plumbers, electricians, HVAC companies, landscapers and other trades get more leads from Google and show up in ChatGPT, and what our plans cost.",
    answer: `Every trade wins leads from Google the same basic way: a complete Google Business Profile, a clear page for each service and area, real reviews, and answers to the questions customers ask. What changes by trade is how customers search: urgently, by season, or after weeks of research. ${PRICE_NOTE}`,
    updated: "2026-12-11",
    sections: [
      {
        h: "What every trade has in common",
        p: [
          "Customers looking for a trade tend to search in one of two ways. Urgent jobs, like a burst pipe or a dead furnace, start on a phone with a short search, and the call usually goes to whoever shows up first in the map results with good reviews and a phone number. Planned jobs, like a remodel or a new pool, start with research: comparing companies, reading reviews, and more and more often asking ChatGPT or Google's AI answers who is good nearby.",
          "So the work is the same in outline for every trade, and the weighting changes. Urgent trades lean on the Google Business Profile, map results and click-to-call. Planned trades lean on detailed service pages, project photos, pricing guidance and answers to research questions.",
        ],
        list: [
          "A complete, accurate Google Business Profile with the right categories and service area.",
          "One page for each main service, and for each area you genuinely serve.",
          "Genuine reviews, asked for after every job.",
          "Direct answers to cost, timing and how-to-choose questions, which both Google and AI assistants can quote.",
        ],
      },
      {
        h: "Roofers",
        p: [
          "Roofing demand spikes after storms and with the seasons, and homeowners compare several roofers before they sign. Pages for repair, replacement and insurance-claim work, each with photos of local jobs, do more than one general roofing page. Reviews that mention the type of roof and the town help in the map results.",
          "When people ask ChatGPT who replaces roofs near them, assistants lean on sources that agree with each other: your site, your Google profile, reviews and local directories. A roofing site that explains materials, typical timelines and how to spot storm damage gives an assistant something to cite.",
        ],
      },
      {
        h: "Electricians",
        p: [
          "Electrical work splits between emergencies and planned jobs such as panel upgrades, EV chargers and remodel wiring. Emergency searches are won in the map results, so hours, service area and a working phone number have to be right everywhere. Planned jobs need their own pages that explain the work, permits and what affects the price.",
          "For AI assistants, licensing and safety questions come up often. Pages that clearly state your licence, the areas you serve and the jobs you do are easier for an assistant to recommend with confidence.",
        ],
      },
      {
        h: "Plumbers",
        p: [
          "Plumbing is the most urgent of the trades: most calls come from someone with water on the floor, searching on a phone. The Google Business Profile, map results, reviews and a tap-to-call button do most of the work. Separate pages for drain cleaning, water heaters, leaks and sewer lines catch the more specific searches.",
          "People also ask AI assistants planning questions, like how much a sewer line replacement costs or whether to repair or replace a water heater. Plain answers to those questions on your pages make it easier for ChatGPT to mention you.",
        ],
      },
      {
        h: "HVAC companies",
        p: [
          "HVAC searches follow the weather: furnace repair in the first cold snap, AC repair in the first heat wave, and replacement research in between. Seasonal service pages that are ready before the rush, plus maintenance-plan and financing information, cover both the urgent and the planned side.",
          "Replacement questions, like heat pump versus furnace or what size system a house needs, are exactly what people ask AI assistants. Clear, local answers to them help an HVAC company get named.",
        ],
      },
      {
        h: "Landscapers",
        p: [
          "Landscaping is seasonal and visual. Customers want to see finished work in their area, so project galleries with short descriptions and the town name help more than a long list of services. Separate pages for design, installation, maintenance and hardscaping match how people search.",
          "AI assistants are asked things like which landscapers near me do xeriscaping. If your site says plainly what you specialise in and where you work, an assistant has a fact it can repeat.",
        ],
      },
      {
        h: "Pool builders",
        p: [
          "Pool buyers research for weeks or months, so the job is to be useful early: pages on pool types, typical costs and timelines, permits and maintenance. Project photos, and reviews that describe the whole build, carry a lot of weight on a purchase this size.",
          "Because the research is long, buyers often ask AI assistants to compare builders or explain options. Detailed, honest pages are what get cited.",
        ],
      },
      {
        h: "Custom home builders",
        p: [
          "Custom home leads come from a small number of very high-value searches and a lot of research. Portfolio pages for each home, a clear explanation of your process from lot to move-in, and honest guidance on cost per square foot do more than general marketing copy.",
          "Buyers ask AI assistants which custom home builders in an area have a good reputation. That answer is drawn from reviews, local coverage, Parade of Homes listings and your own site, so they all need to tell the same story.",
        ],
      },
      {
        h: "General contractors",
        p: [
          "General contractors usually offer many services, and the most common mistake is putting them all on one page. A page for each kind of project, with photos and the towns you work in, gives Google a clear match for each search.",
          "For AI assistants, clarity about scope matters: which projects you take on, which you don't, and the size of job you're set up for. Vague all-purpose descriptions are hard to recommend.",
        ],
      },
      {
        h: "Remodelers",
        p: [
          "Remodeling searches are usually specific: kitchen remodel, basement finish, bathroom remodel. Each deserves its own page with before-and-after photos, a typical timeline and the factors that drive cost. Reviews that mention the room and the town are especially useful.",
          "Homeowners ask AI assistants how much a kitchen remodel costs or how to choose a remodeler. Remodelers who answer those questions plainly on their own site are easier to cite.",
        ],
      },
      {
        h: "Garage door companies",
        p: [
          "Garage door work is mostly urgent repair, like a broken spring or a door off its track, plus planned replacements. Map results, fast-loading pages and a visible phone number win the urgent calls. Pages for spring repair, openers and new doors catch the specific searches.",
          "Spam listings are common in this trade, so assistants and Google look hard at consistency. Use one business name, one address or service area and one phone number everywhere.",
        ],
      },
      {
        h: "Pest control companies",
        p: [
          "Pest control searches name the pest: ants, mice, wasps, bed bugs. A page for each common pest in your area, explaining treatment and whether it's safe for kids and pets, matches those searches. Recurring-service plans deserve their own page too.",
          "Safety questions are common in AI assistants. Clear answers about products, re-entry times and guarantees make your business easier to recommend.",
        ],
      },
      {
        h: "Cleaning companies",
        p: [
          "Cleaning customers compare on trust and price. Published starting prices, clear service lists for standard, deep, move-out and commercial cleaning, and plenty of recent reviews matter more than clever copy. Say plainly whether your cleaners are employees, insured and background-checked.",
          "AI assistants are asked for trusted cleaners nearby, and they lean on reviews and consistent listings. Accurate profiles on Google, Yelp and the main directories help.",
        ],
      },
      {
        h: "Small local businesses",
        p: [
          "If your trade isn't listed above, the same rules apply. Get the Google Business Profile complete and accurate, give each service its own page, ask every happy customer for a review, and answer the questions people ask before they buy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who can help my trade business show up on ChatGPT?",
        a: "You can do much of the groundwork yourself: let AI crawlers read your site, keep your business facts consistent, and answer customers' questions on your pages. An agency that offers GEO and AEO, like ours, can do the research, content and tracking each month.",
      },
    ],
    sources: [GOOGLE_LOCAL, GOOGLE_STARTER, OPENAI_BOTS],
    related: [
      { label: "Get more leads from Google", href: "/guides/get-more-leads-from-google" },
      { label: "How much SEO costs", href: "/guides/seo-cost" },
      { label: "Plans and prices", href: "/services/search-optimization" },
    ],
  },
  {
    slug: "get-more-leads-from-google",
    label: "More leads from Google",
    title: "How to Get More Leads from Google Without Ads",
    h1: "How to get more leads from Google without paying for ads",
    description:
      "Practical steps for local service businesses to get more calls, booked appointments and qualified leads from Google search and Maps without paying for ads.",
    answer:
      "Most free leads from Google come from three places: the map results, which run on your Google Business Profile and reviews; service pages that match what people search; and a website that makes it easy to call or book. Fix those three, then add content that answers buyers' questions.",
    updated: "2026-12-11",
    sections: [
      {
        h: "Google Maps and local rankings",
        p: [
          "Google says local results are based mainly on relevance, distance and prominence. You can't change distance, but you can change the other two: choose the most accurate primary category, fill in every field, list your services and service area, add real photos, and keep your hours correct. Prominence comes from reviews, how well known your business is, and your website, so ask every customer for a review and reply to all of them.",
          "Beyond the map, your website needs a clear connection to the places you serve: a page for each real service area that describes the work you do there, not a copy of another town's page with the name swapped, and the same business name, phone number and address or service area on your site and every listing.",
        ],
      },
      {
        h: "Making your website easy for Google to rank",
        p: [
          "Google's own guidance comes down to pages that are useful, easy to crawl and clearly about one thing. Start with the pages that make money: one page for each main service, with a title and main heading that say what it is and where, a clear answer near the top, real photos, and an obvious way to call or book. Then fix what stops Google reading the site, such as broken links, slow pages on phones and pages accidentally hidden from search.",
          "Treat any single tool's SEO score as a rough guide. Google Search Console shows which pages are indexed and which searches you appear for, PageSpeed Insights shows how fast pages load on phones, and searching your main services with your town name shows where you actually stand.",
        ],
      },
      {
        h: "How to do keyword research for a local business",
        p: [
          "Start with how your customers talk, not with a tool. List every service you offer, the problems that lead people to call you, and the towns you serve. Then check Google's autocomplete and the People also ask questions for each, and look at the search terms in your Google Search Console account if you have one.",
          "Group the searches by intent: ready-to-hire searches (a service plus a town), research questions (cost, how long, how to choose), and urgent problems. Each group needs a different kind of page.",
        ],
      },
      {
        h: "How to improve website authority",
        p: [
          "Authority is earned when other credible sites mention or link to you. For local businesses the realistic sources are local news, chambers of commerce, trade associations, suppliers and manufacturers, sponsorships and community groups. Accurate listings on the main directories help too.",
          "Avoid link schemes, paid link packages and private blog networks. Google's spam policies name them directly, and a penalty costs far more than the links ever bring in.",
        ],
      },
      {
        h: "Turning website visitors into calls and booked appointments",
        p: [
          "To get more calls and booked appointments, start with your website's contact step, where many leads are lost. Put the phone number and a call button where people can see them on a phone, keep forms short, say how quickly you reply, and show real reviews and photos near the point of contact. Let people book online if they want to; for jobs that need a quote, offer a short call or an on-site estimate with a clear next step.",
          "Calls from Google come mostly through the Business Profile's call button and tap-to-call on mobile search, so make sure that number is answered during the hours you list. If you use a tracking number, put it in the profile's primary number field and keep your main number as an additional one.",
          "If you get enquiries that don't fit, say clearly on the page what you do and don't do, which areas you cover and, where you can, a starting price. You'll get fewer but better leads. Contractors usually win the most leads with a page for each type of project, project photos with the town named, and reviews that describe the job; see our guide to SEO for home service trades.",
        ],
      },
      {
        h: "Cutting back on paid ads",
        p: [
          "Cut back on ads gradually: keep them on the searches that bring paying work, build organic visibility for your most profitable services first, and reduce ads only where you already show up well for free. Ads stop the day you stop paying, while organic visibility builds over months.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long before free Google leads pick up?",
        a: "Map and on-page fixes can show up within weeks once Google recrawls the pages. Content and authority build over months. It depends on your market and starting point, and no one can guarantee a timeline.",
      },
    ],
    sources: [GOOGLE_STARTER, GOOGLE_LOCAL, GOOGLE_SPAM],
    related: [
      { label: "SEO by trade", href: "/guides/seo-for-home-service-trades" },
      { label: "Why customers can't find you", href: "/guides/why-customers-cant-find-your-business" },
      { label: "SEO service", href: "/services/seo" },
    ],
  },
  {
    slug: "why-customers-cant-find-your-business",
    label: "Why customers can't find you",
    title: "Why Customers Can't Find Your Business Online",
    h1: "Why can't customers find your business online?",
    description:
      "The common reasons a local business doesn't show up in Google or ChatGPT: indexing problems, ranking drops, stronger competitors and missing information, and how to check each.",
    answer:
      "Usually one of four things: Google hasn't indexed your pages, your pages don't clearly match what people search, competitors have more reviews and better pages, or your business details are inconsistent across the web. Each one can be checked, and most can be fixed.",
    updated: "2026-12-11",
    sections: [
      {
        h: "Why is my business invisible online?",
        p: [
          "Start with the basics. Search your business name: if your website and Google Business Profile don't appear, Google may not have indexed your site or verified your profile. If they appear for your name but not for your services, the problem is relevance: your pages don't clearly say what you do and where.",
        ],
      },
      {
        h: "Why is my website not indexed?",
        p: [
          "Google Search Console's Page indexing report shows which pages Google has indexed and why others were left out. Common causes are a noindex tag left over from development, a robots.txt rule blocking the site, pages that redirect or return errors, and pages Google found but considered duplicates or too thin to index.",
          "Fix the cause, then use the URL Inspection tool to ask Google to recrawl the important pages.",
        ],
      },
      {
        h: "Why did my Google rankings drop?",
        p: [
          "Google's guidance on traffic drops lists the usual causes: technical problems such as a broken redirect or a page accidentally set to noindex, a manual action, a core algorithm update, seasonal changes in what people search, and competitors improving. Compare the date of the drop with any site changes and with Google's published update dates before changing anything.",
        ],
      },
      {
        h: "Why is my organic traffic declining?",
        p: [
          "A slow decline is often not a penalty. Searches may be shifting to map results or AI answers that send fewer clicks, competitors may have added better pages, or your content may have aged. Search Console shows whether you are losing impressions (fewer people see you) or clicks (people see you but choose someone else), and the fix is different for each.",
        ],
      },
      {
        h: "Why is my competitor ranking higher?",
        p: [
          "Look at what their page does that yours doesn't. Often it's simple: a dedicated page for the exact service, more and more recent reviews, a better-matched Google Business Profile category, faster pages, or more mentions from local sites. Compare like with like, their service page against yours, not their whole site.",
        ],
      },
      {
        h: "Why do customers find my competitors instead?",
        p: [
          "In the map results, distance matters, so a competitor closer to the searcher may show first. Beyond distance, Google weighs relevance and prominence: how well the profile and website match the search, and how well known and reviewed the business is. Those are the parts you can change.",
        ],
      },
      {
        h: "Why is my website getting no leads?",
        p: [
          "If people visit but don't get in touch, the problem is the page, not the ranking. Check it on a phone: is the phone number visible and tappable, does the page say where you work and roughly what it costs, are there real reviews, and is the form short? If very few people visit at all, go back to indexing and rankings.",
        ],
      },
      {
        h: "Why does ChatGPT recommend my competitors?",
        p: [
          "AI assistants recommend businesses they can read about and cross-check. A competitor that is described consistently on its own site, its Google profile, review sites and local directories gives an assistant facts it can trust. If your details are missing, out of date or contradictory, an assistant has less to go on.",
        ],
      },
      {
        h: "Why is ChatGPT not mentioning my business?",
        p: [
          "First check that AI crawlers can read your site. OpenAI says sites that block its search crawler, OAI-SearchBot, won't be shown in ChatGPT search answers. Then make sure your site states plainly what you do and where, and that the same facts appear on your listings and review profiles.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I check if Google has indexed my website?",
        a: "Use the Page indexing report and URL Inspection tool in Google Search Console. Searching site:yourdomain.com in Google gives a rough idea, but Search Console is the reliable source.",
      },
      {
        q: "Can a free audit tell me why I'm not showing up?",
        a: "A good audit checks indexing, page targeting, your Google Business Profile, reviews and how AI assistants describe you. Our free visibility audit covers most of these checks and explains each finding in plain language.",
      },
    ],
    sources: [GOOGLE_INDEXING, GOOGLE_DROPS, GOOGLE_LOCAL, OPENAI_BOTS],
    related: [
      { label: "Get more leads from Google", href: "/guides/get-more-leads-from-google" },
      { label: "Get recommended by ChatGPT", href: "/guides/chatgpt-visibility" },
      { label: "Book a free visibility audit", href: "/#book" },
    ],
  },
];
