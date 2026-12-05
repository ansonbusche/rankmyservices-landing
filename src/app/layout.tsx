import type { Metadata } from "next";
import { Inter, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_E164, SITE_URL } from "@/lib/config";
import { JsonLd, siteGraph } from "@/lib/schema";
import { OG_IMAGE } from "@/lib/seo";
import { ChatWidget } from "@/components/ChatWidget";
import Script from "next/script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const title = `SEO & GEO Services | Rank Higher & Get Cited by AI | ${BRAND_NAME}`;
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
        <JsonLd data={siteGraph} />
        {children}
        <ChatWidget />
        <a
          href={`tel:${PHONE_E164}`}
          className="fixed bottom-4 left-4 z-50 hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg transition-shadow hover:shadow-xl md:inline-flex"
        >
          Call us: {PHONE_DISPLAY}
        </a>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6a978f29e27858db9ec7c682"
          data-source="WEB_USER"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
