import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

// One deliberate choice per crawler (owner decision 2026-12-11, following the
// Day 0 master plan): search and assistant crawlers are allowed, because being
// found and cited by AI search is the point of GEO; training-only crawlers are
// blocked, because blocking them does not affect search visibility.
const AI_SEARCH_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Bingbot",
  "Applebot",
  "meta-webindexer",
  "meta-externalfetcher",
  // Google-Extended also controls grounding for Gemini answers, not only
  // training, so it stays allowed to keep Gemini able to cite the site.
  "Google-Extended",
];

const TRAINING_ONLY_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Applebot-Extended",
  "meta-externalagent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_SEARCH_CRAWLERS, allow: "/", disallow: ["/api/"] },
      { userAgent: TRAINING_ONLY_CRAWLERS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
