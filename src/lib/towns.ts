import type { QA } from "@/lib/qa";

// Utah town pages (/utah/<slug>). Owner-confirmed 2026-12-08 (in chat): fulfillment
// is delivered remotely anywhere in the US, including every Utah town listed here.
// Owner-stated 2026-12-11 (fact in-person-or-online): Utah County clients can meet
// in person or online; the monthly work is still delivered remotely.
// Each page uses only public facts about the town (county, neighbors, landmarks)
// plus the company's published facts. Not claimed: an office or address in the town,
// local clients, reviews or rankings. In-person meetings: Utah County only.

export type Town = {
  slug: string;
  name: string;
  county: string;
  /** One-line public description of where the town is. */
  where: string;
  /** Unique opening paragraph for this town's page. */
  intro: string;
  /** What local search looks like there (public context, no client claims). */
  local: string;
  nearby: string[];
  faqs: QA[];
  caseStudies: string[];
};

export const TOWNS: Town[] = [
  {
    slug: "lehi",
    name: "Lehi",
    county: "Utah County",
    where: "at the north end of Utah County, home of the Silicon Slopes tech corridor and Thanksgiving Point",
    intro:
      "Lehi has grown from a farm town into one of Utah's busiest business corridors, which means more local service companies competing for the same Google results and AI answers. We help Lehi service businesses show up when customers search or ask an AI assistant who to hire.",
    local:
      "With new neighborhoods filling in on both sides of I-15 and tech employers drawing new residents, many Lehi customers are new to the area and start from a search: \"plumber near me\", \"roofer in Lehi\", or a question to ChatGPT. Showing up for those searches depends on a clear website, consistent business information and pages that answer the questions those customers ask.",
    nearby: ["saratoga-springs", "eagle-mountain", "draper", "pleasant-grove"],
    faqs: [
      { q: "Do you work with service businesses in Lehi, Utah?", a: "Yes. Rank My Services is based in nearby American Fork and works with service businesses in Lehi and across Utah. Work is delivered remotely, so where you're located never limits what we can do." },
      { q: "Is Lehi too competitive for a small business to rank?", a: "Lehi's growth means more competitors, but a clear website, consistent business information and helpful answers let a smaller business compete. We start by measuring who shows up today and why." },
    ],
    caseStudies: ["roofing-seo", "roofing-geo", "roofing-paid-search"],
  },
  {
    slug: "saratoga-springs",
    name: "Saratoga Springs",
    county: "Utah County",
    where: "on the northwest shore of Utah Lake, one of the fastest-growing cities in Utah",
    intro:
      "Saratoga Springs keeps adding neighborhoods, and new households tend to search for the same things: landscapers, HVAC, cleaners, contractors. We help service businesses in Saratoga Springs show up on Google and in AI answers when those searches happen.",
    local:
      "Many Saratoga Springs homes are new builds, so searches lean toward landscaping, fencing, window coverings, HVAC maintenance and home improvement. Customers often compare a few businesses quickly, so the ones with clear service pages, published areas served and straightforward answers tend to get the call.",
    nearby: ["lehi", "eagle-mountain", "american-fork", "orem"],
    faqs: [
      { q: "Do you help businesses in Saratoga Springs, Utah?", a: "Yes. We work with service businesses in Saratoga Springs and across Utah County from our base in American Fork. We can meet in person or online, and you pay the same published monthly price as every other client." },
      { q: "My customers are mostly new homeowners. Does that change the strategy?", a: "It shapes which searches and questions we target first. New homeowners search for services they haven't needed before, so pages that explain the service, the area you cover and what it costs tend to matter most." },
    ],
    caseStudies: ["landscaping-geo", "landscaping-paid-search", "lawn-care-seo"],
  },
  {
    slug: "eagle-mountain",
    name: "Eagle Mountain",
    county: "Utah County",
    where: "in Cedar Valley on the west side of Utah County, west of Saratoga Springs",
    intro:
      "Eagle Mountain covers a lot of ground, so customers rely on search to find out which businesses actually serve their part of town. We help Eagle Mountain service businesses make that clear to Google and to AI assistants.",
    local:
      "Because Eagle Mountain is spread out across Cedar Valley, \"do you serve my area?\" is one of the first questions customers ask. A website that states the areas you serve, backed by consistent business information on Google, helps you appear for those searches instead of a company across the valley.",
    nearby: ["saratoga-springs", "lehi", "american-fork", "draper"],
    faqs: [
      { q: "Can you help my Eagle Mountain business show up in Google Maps?", a: "We work on the things that influence local results: your website's service and area pages, consistent business information, and recommendations for your Google Business Profile. Map rankings are never guaranteed, and we tell you what we can and can't control." },
      { q: "Do you meet in person in Eagle Mountain?", a: "Sure, if you'd like to. We're based in American Fork, about half an hour away. The day-to-day work happens remotely, and we stay in touch by phone, email and video call." },
    ],
    caseStudies: ["construction-geo", "roofing-exterior-seo", "tree-lawn-care-paid-search"],
  },
  {
    slug: "pleasant-grove",
    name: "Pleasant Grove",
    county: "Utah County",
    where: "between American Fork and Lindon at the foot of Mount Timpanogos",
    intro:
      "Pleasant Grove sits right next to our home base in American Fork. We help Pleasant Grove service businesses show up on Google and in AI answers.",
    local:
      "Pleasant Grove customers search across a tight cluster of cities: American Fork, Lindon, Orem and Pleasant Grove itself. Businesses that clearly state every area they serve, rather than one city, tend to show up for more of those searches.",
    nearby: ["american-fork", "orem", "lehi", "provo"],
    faqs: [
      { q: "Is there an SEO agency near Pleasant Grove, Utah?", a: "Yes. Rank My Services is based in American Fork, right next to Pleasant Grove. We offer SEO, GEO + AEO and a combined Full Search Stack, delivered remotely at published monthly prices." },
      { q: "Should my site target Pleasant Grove or all of Utah County?", a: "Usually both: a clear main service area plus honest pages for the other cities you really serve. We base that on where your customers actually come from, not on stuffing city names into pages." },
    ],
    caseStudies: ["hvac-air-quality-seo", "plumbing-geo", "hvac-paid-search"],
  },
  {
    slug: "orem",
    name: "Orem",
    county: "Utah County",
    where: "in central Utah County, home of Utah Valley University, between Provo and Lindon",
    intro:
      "Orem is one of Utah County's largest cities and a busy market for home and local services. We help Orem service businesses earn more visibility in Google Search, Google Maps and AI assistants.",
    local:
      "Orem's mix of long-time homeowners, rentals and student housing near Utah Valley University creates steady demand for repairs, cleaning, moving and home services. Competition for those searches is real, so clear service pages and accurate business information make a difference.",
    nearby: ["provo", "pleasant-grove", "american-fork", "saratoga-springs"],
    faqs: [
      { q: "Do you offer SEO for Orem, Utah businesses?", a: "Yes. We work with service businesses in Orem and across Utah County. Plans start at the published monthly prices on our SEO & AI Search page, and we never promise rankings." },
      { q: "How do AI assistants decide which Orem business to recommend?", a: "They draw on information they can find and trust: your website, your business listings and what other sites say about you. We make that information clear, consistent and easy for AI tools to read." },
    ],
    caseStudies: ["commercial-hvac-seo", "plumbing-geo", "landscaping-paid-search"],
  },
  {
    slug: "provo",
    name: "Provo",
    county: "Utah County",
    where: "the Utah County seat, home of Brigham Young University",
    intro:
      "Provo is Utah County's largest city and its county seat, with a constant flow of new residents. We help Provo service businesses show up on Google and in AI answers.",
    local:
      "Every year brings new households to Provo, many of whom have never hired a local contractor or service company here before. They start with a search or an AI question, so the businesses that answer common questions clearly on their own websites have an advantage.",
    nearby: ["orem", "pleasant-grove", "spanish-fork", "american-fork"],
    faqs: [
      { q: "Do you help Provo, Utah businesses with SEO and AI search?", a: "Yes. Rank My Services works with service businesses in Provo and across Utah from our base in American Fork. Work is delivered remotely at the same published prices for everyone." },
      { q: "How long does SEO take to work in Provo?", a: "SEO usually takes months, not weeks. Competition, your website's starting point and how consistent your business information is all affect the timeline." },
    ],
    caseStudies: ["roofing-seo", "construction-geo", "multi-market-roofing-paid-search"],
  },
  {
    slug: "spanish-fork",
    name: "Spanish Fork",
    county: "Utah County",
    where: "in south Utah County, near Springville, Mapleton and Salem",
    intro:
      "Spanish Fork is one of the main cities in south Utah County, and local customers there often search across several nearby towns at once. We help Spanish Fork service businesses show up for those searches on Google and in AI answers.",
    local:
      "Customers in south Utah County often compare businesses from several of these neighboring towns before they call. A website that clearly lists the towns you serve, with consistent business information everywhere it appears, helps you appear in more of those comparisons.",
    nearby: ["provo", "orem", "pleasant-grove", "american-fork"],
    faqs: [
      { q: "Do you work with businesses in Spanish Fork, Utah?", a: "Yes. We help service businesses in Spanish Fork and the rest of south Utah County. Meetings can be in person or online, and the plans cost the same here as anywhere else." },
      { q: "Can one website rank for Spanish Fork and nearby towns?", a: "Yes, if it honestly reflects where you work. We build clear service-area information and, where it makes sense, pages for the towns you really serve, without thin copy-and-paste city pages." },
    ],
    caseStudies: ["tree-lawn-care-paid-search", "lawn-care-seo", "landscaping-geo"],
  },
  {
    slug: "draper",
    name: "Draper",
    county: "Salt Lake County",
    where: "at the south end of the Salt Lake Valley, at the Point of the Mountain between Salt Lake and Utah counties",
    intro:
      "Draper sits where Salt Lake County meets Utah County, so local businesses compete with companies from both valleys. We help Draper service businesses stand out on Google and in AI assistant answers.",
    local:
      "Because Draper sits on the county line, customers there see results from both Salt Lake County and Utah County companies. Clear location and service-area information, plus answers to the questions Draper customers actually ask, help you appear as the local option.",
    nearby: ["sandy", "south-jordan", "lehi", "salt-lake-city"],
    faqs: [
      { q: "Do you serve Draper, Utah?", a: "Yes. Rank My Services works with service businesses in Draper and across Salt Lake and Utah counties. We're based in American Fork and deliver everything remotely." },
      { q: "Do you focus on Google or AI search for Draper businesses?", a: "Both. SEO covers Google Search and Maps; GEO + AEO covers AI assistants like ChatGPT and Gemini. You can choose either, or the combined Full Search Stack." },
    ],
    caseStudies: ["roofing-exterior-seo", "roofing-geo", "roofing-paid-search"],
  },
  {
    slug: "sandy",
    name: "Sandy",
    county: "Salt Lake County",
    where: "in the southeast Salt Lake Valley, near the mouth of Little Cottonwood Canyon",
    intro:
      "Sandy is one of Salt Lake County's largest suburbs, with an established base of homeowners and steady demand for local services. We help Sandy service businesses show up on Google and in AI answers.",
    local:
      "Sandy's established neighborhoods generate constant demand for repairs, remodels, HVAC, roofing and landscaping. Some of those customers now ask an AI assistant as well as searching, which makes clear, consistent business information more important.",
    nearby: ["draper", "south-jordan", "salt-lake-city", "lehi"],
    faqs: [
      { q: "Do you offer SEO and AI search for Sandy, Utah businesses?", a: "Yes. We work with service businesses in Sandy and throughout Salt Lake County, delivered remotely from our base in American Fork, at published monthly prices." },
      { q: "Can you guarantee my Sandy business ranks first?", a: "No. Be wary of anyone who promises that. Rankings and AI answers vary by search, platform and person. We improve what's within our control and report on it monthly." },
    ],
    caseStudies: ["hvac-air-quality-seo", "plumbing-geo", "hvac-paid-search"],
  },
  {
    slug: "south-jordan",
    name: "South Jordan",
    county: "Salt Lake County",
    where: "in the southwest Salt Lake Valley, home of the Daybreak community",
    intro:
      "South Jordan has grown quickly, with whole new communities like Daybreak adding customers every year. We help South Jordan service businesses reach them through Google and AI assistants.",
    local:
      "Growth in South Jordan means many residents are looking for their first local landscaper, cleaner, HVAC company or contractor. Those customers search and ask AI assistants for recommendations, so being easy to find and easy to understand matters.",
    nearby: ["draper", "sandy", "salt-lake-city", "lehi"],
    faqs: [
      { q: "Do you help service businesses in South Jordan, Utah?", a: "Yes. Rank My Services works with service businesses in South Jordan and across Utah. All work is delivered remotely at the same published monthly prices." },
      { q: "What do you need from me to get started?", a: "Access to your website, your Google Business Profile details, the services you want more of and the areas you really serve. We handle the rest and keep you updated with a monthly report." },
    ],
    caseStudies: ["landscaping-geo", "lawn-care-seo", "landscaping-paid-search"],
  },
  {
    slug: "salt-lake-city",
    name: "Salt Lake City",
    county: "Salt Lake County",
    where: "Utah's capital and largest city, the Salt Lake County seat",
    intro:
      "Salt Lake City is one of Utah's most competitive local search markets. We help service businesses there compete on Google and show up in AI answers from ChatGPT, Gemini and Perplexity.",
    local:
      "Many service categories in the capital have plenty of competitors, and many customers search by neighborhood as well as by city. Winning more of those searches takes clear service pages, accurate business information everywhere it appears, and answers that AI tools can quote.",
    nearby: ["sandy", "south-jordan", "draper", "ogden"],
    faqs: [
      { q: "Do you offer SEO in Salt Lake City?", a: "Yes. We work with service businesses in Salt Lake City and throughout Utah. Our SEO plans are scoped by market size, and a competitive metro market like this one often fits the Regional Growth or Market Authority plan." },
      { q: "Is Salt Lake City too competitive for AI search?", a: "Competition matters, but AI assistants weigh clear, consistent and well-supported information, not just size. We make sure what AI tools find about your business is accurate and easy to cite." },
    ],
    caseStudies: ["commercial-hvac-seo", "roofing-geo", "multi-market-roofing-paid-search"],
  },
  {
    slug: "ogden",
    name: "Ogden",
    county: "Weber County",
    where: "the Weber County seat in northern Utah",
    intro:
      "Ogden is Weber County's largest city. We help Ogden service businesses show up on Google and in AI answers.",
    local:
      "Ogden customers search across Weber and Davis counties, from Ogden itself to Roy, Layton and North Ogden. Clear service-area information and pages that answer local customers' questions help you show up across that wider area.",
    nearby: ["salt-lake-city", "sandy", "st-george", "lehi"],
    faqs: [
      { q: "Do you work with businesses in Ogden, Utah?", a: "Yes. We work with service businesses in Ogden and anywhere in Utah. Everything is delivered remotely, so distance from our American Fork base doesn't matter." },
      { q: "Does the mix of customers around Ogden change how you approach local search?", a: "It can. Customers range from Weber State University students and staff to families connected to Hill Air Force Base to the south and long-settled neighborhoods, so the questions they ask differ. We look at what customers in your part of the area actually search for before deciding which pages and answers to build." },
    ],
    caseStudies: ["roofing-seo", "construction-geo", "roofing-paid-search"],
  },
  {
    slug: "st-george",
    name: "St. George",
    county: "Washington County",
    where: "in southwestern Utah, the Washington County seat",
    intro:
      "St. George is one of Utah's fastest-growing markets, far from the Wasatch Front but well within reach of a remote team. We help St. George service businesses get found on Google and in AI answers.",
    local:
      "Many St. George residents and seasonal visitors are new to the area, which makes search the default way to find a local business. Pool service, HVAC, landscaping and home services all see strong search demand, and clear, consistent information helps you stand out.",
    nearby: ["salt-lake-city", "provo", "ogden", "sandy"],
    faqs: [
      { q: "Can a remote agency help my St. George business?", a: "Yes. All of our work is delivered remotely by video call, phone and email, so a St. George business gets the same service as one in American Fork, at the same published prices." },
      { q: "Do you know the St. George market?", a: "We research each client's market from scratch: the searches customers use, the questions they ask AI assistants and which competitors show up. That research shapes everything we change on your site." },
    ],
    caseStudies: ["hvac-paid-search", "hvac-air-quality-seo", "landscaping-geo"],
  },
];

export const townBySlug = (slug: string) => TOWNS.find((t) => t.slug === slug);

/** href for a nearby-town slug, including the existing American Fork page. */
export const townHref = (slug: string) => (slug === "american-fork" ? "/american-fork" : `/utah/${slug}`);
export const townName = (slug: string) => (slug === "american-fork" ? "American Fork" : townBySlug(slug)?.name ?? slug);

/** Questions every town page shares (prices and guarantees come from published facts). */
export function sharedTownFaqs(town: Town, prices: { seo: string; geo: string; stack: string }): QA[] {
  return [
    {
      q: `How much does SEO cost for businesses in ${town.name}?`,
      a: `Our published prices are the same in ${town.name} as everywhere else: SEO starts at ${prices.seo}/month, GEO + AEO is ${prices.geo}/month and the Full Search Stack starts at ${prices.stack}/month. National SEO is quoted.`,
    },
    {
      q: "How fast will you get back to me?",
      a: "We reply within one business day. Our hours are Monday to Friday, 9am to 5pm Mountain Time.",
    },
  ];
}
