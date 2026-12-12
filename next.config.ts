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
    ];
  },
};

export default nextConfig;
