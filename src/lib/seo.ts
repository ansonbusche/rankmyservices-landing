import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/lib/config";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Rank My Services — get found on Google, get recommended by AI",
};

/**
 * Per-page metadata with a self-referencing canonical and complete
 * Open Graph / Twitter cards. Child pages replace the parent's openGraph
 * object wholesale in Next.js, so every page must carry its own image.
 */
export function pageMetadata({
  path,
  title,
  description,
  socialTitle,
  index = true,
  absoluteTitle = false,
}: {
  path: string;
  /** Short title; the layout template appends " | Rank My Services". */
  title: string;
  description: string;
  /** Full title for social cards (not templated). */
  socialTitle?: string;
  index?: boolean;
  /** Use the title as-is, without the brand suffix (for titles that would pass 65 characters with it). */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = socialTitle ?? (absoluteTitle ? title : `${title} | ${BRAND_NAME}`);
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: { index, follow: true },
    openGraph: {
      type: "website",
      url,
      siteName: BRAND_NAME,
      title: fullTitle,
      description,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
