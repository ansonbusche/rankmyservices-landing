import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_E164, SITE_URL } from "@/lib/config";
import { JsonLd, siteGraph } from "@/lib/schema";
import { OG_IMAGE } from "@/lib/seo";
import { ChatWidget } from "@/components/ChatWidget";
import { HideOnFunnel } from "@/components/HideOnFunnel";
import { Analytics } from "@/components/Analytics";
import { ClickTracking } from "@/components/ClickTracking";

// Fonts are files in this repository (src/fonts), served from the site itself.
// Nothing is fetched from Google Fonts at build time or in the visitor's
// browser. All three families are SIL Open Font License; latin subset.
const inter = localFont({
  src: "../fonts/Inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const archivo = localFont({
  src: "../fonts/Archivo-latin-variable.woff2",
  variable: "--font-archivo",
  weight: "500 900",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    { path: "../fonts/IBMPlexMono-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/IBMPlexMono-latin-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const title = `SEO & GEO Services: Rank Higher, Get Cited by AI | ${BRAND_NAME}`;
const description =
  "SEO and GEO for established businesses: rank higher in Google and get recommended when customers ask ChatGPT, Claude, Gemini, or Perplexity who to hire.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${BRAND_NAME}`,
  },
  description,
  applicationName: BRAND_NAME,
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  category: "Marketing services",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "3z_jdJWsivBGTcLO7CGeYju3TwEn3mvRHs9Rug_quMM",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BRAND_NAME,
    title,
    description,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivo.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd data={siteGraph} />
        {children}
        <Analytics />
        <ClickTracking />
        <HideOnFunnel>
          <aside aria-label="Quick contact">
          <ChatWidget />
          <a
            href={`tel:${PHONE_E164}`}
            className="fixed bottom-4 left-4 z-50 hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg transition-shadow hover:shadow-xl md:inline-flex"
          >
            Call or text: {PHONE_DISPLAY}
          </a>
          </aside>
        </HideOnFunnel>
      </body>
    </html>
  );
}
