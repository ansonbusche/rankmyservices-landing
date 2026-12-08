export const FAQS = [
  {
    q: "How fast will you get back to me?",
    a: "We reply within one business day. Our hours are Monday to Friday, 9am to 5pm Mountain Time, and the free AI visibility call can be booked online at any time.",
  },
  {
    q: "Do you only do GEO, or regular SEO too?",
    a: "Both. Our SEO plans cover technical audits, on-page optimization, local SEO, Google Business Profile recommendations, citation research and new content, and our GEO + AEO plan covers AI search. Buy either one, or both together as the Full Search Stack.",
  },
  {
    q: "Do I have to buy SEO and GEO together?",
    a: "No. We scope the engagement around what you already have. If you already run solid SEO, we can focus purely on GEO. If you're starting from zero on both, we build the full program. Most clients run both because the two compound over time.",
  },
  {
    q: "What is GEO, in plain terms?",
    a: "GEO — Generative Engine Optimization — is the practice of making your content easy for AI to reference, summarize, and cite in answers from ChatGPT, Claude, and Google AI Overviews, so you show up as a trusted option.",
  },
  {
    q: "How is GEO different from SEO?",
    a: "SEO gets a page ranked in a list of links. GEO gets your business named inside the answer itself — often before anyone sees a list of links at all. The two overlap, and strong SEO helps GEO, which is why we run them together instead of picking one.",
  },
  {
    q: "Can you guarantee I'll rank #1 on ChatGPT?",
    a: "No — and anyone who promises that should raise a flag. AI answers shift by prompt, platform, and personalization. We optimize what's actually within our control and track visibility over time.",
  },
  {
    q: "Are you paying ChatGPT to list us?",
    a: "No. This isn't paid placement. We build the authority and content signals AI systems draw on when they research your business.",
  },
  {
    q: "How quickly does this work?",
    a: "Early movement typically shows in 3–6 months, with most campaigns reaching full maturity in 6–12 months as content and authority compound. We won't promise a faster timeline just to close the call.",
  },
  {
    q: "How much do SEO and GEO services cost?",
    a: "Plans are published on our SEO & AI Search page. SEO is $858, $1,386 or $2,231/month depending on market scope, and national SEO is quoted. GEO + AEO is $985/month. SEO and GEO + AEO together as a Full Search Stack are $1,497, $1,897 or $2,697/month, with the shared foundation billed once. Google Ads management starts at $792/month and Meta Ads at $630/month, each with a one-time setup fee.",
  },
  {
    q: "Which AI platforms do you optimize for?",
    a: "ChatGPT, Claude, Gemini, Perplexity, and Google AI Overviews, alongside regular Google search. We improve what those systems can read and trust on your website; we don't control what any of them answer, so mentions and citations aren't guaranteed.",
  },
  {
    q: "What's in the free AI visibility snapshot?",
    a: "We test the high-intent questions customers ask before hiring a business like yours, then show you where you appear in ChatGPT, Claude, Gemini, and Perplexity, which competitors AI recommends instead, your share of voice, your authority gaps, and your biggest opportunities. We walk through it with you on a short strategy call.",
  },
  {
    q: "Who is SEO + GEO a good fit for?",
    a: "Established businesses with real credibility, where one new customer is worth meaningful revenue and buyers research before hiring. It's not a fit if you want guaranteed #1 placement, overnight results, or fake reviews.",
  },
  {
    q: "What do you need from us to get started?",
    a: "Website access and sign-off on new content before it publishes. We work with the photos and video you already have.",
  },
] as const;

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};
