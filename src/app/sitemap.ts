import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/config";
import { SERVICES } from "@/lib/servicesData";
import { GUIDES } from "@/lib/guides";
import { TOWNS } from "@/lib/towns";

export default function sitemap(): MetadataRoute.Sitemap {
  // A fixed release date, not `new Date()`: a lastmod that changes on every
  // build without a content change teaches crawlers to ignore it.
  const lastModified = new Date(CONTENT_UPDATED);

  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/search-optimization", priority: 0.9, changeFrequency: "monthly" },
    ...SERVICES.map((s) => ({
      path: `/services/${s.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    { path: "/utah", priority: 0.8, changeFrequency: "monthly" },
    { path: "/american-fork", priority: 0.8, changeFrequency: "monthly" },
    ...TOWNS.map((t) => ({ path: `/utah/${t.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
    { path: "/guides", priority: 0.6, changeFrequency: "monthly" },
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
    { path: "/seo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/service-terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/accessibility", priority: 0.2, changeFrequency: "yearly" },
  ];

  return pages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
