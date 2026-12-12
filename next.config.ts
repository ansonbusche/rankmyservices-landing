import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Baseline security headers on every route. HSTS and nosniff are already
  // sent by Netlify; these add framing, referrer and device-permission limits.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/pre-call",
        destination: "/roofingpre-call",
        permanent: true,
      },
      // 2026-12-11: /seo merged into /services/seo (one page per service; the two were competing for "SEO services").
      { source: "/seo", destination: "/services/seo", statusCode: 301 },
      { source: "/free-visibility-audit/privacy-notice", destination: "/privacy#free-audit", statusCode: 301 },
    ];
  },
};

export default nextConfig;
