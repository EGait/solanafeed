import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Basic security headers on every page.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Browsers must not guess file types.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Send only our domain, not full URLs, to outside sites.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Every page except /embed/*: stop other sites from loading SolanaFeed
        // in a hidden frame (clickjacking).
        source: "/((?!embed/).*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
      {
        // /embed/* pages are charts made to sit in other sites' iframes.
        // They hold no wallet, swap, or forms, only a chart and a link back.
        source: "/embed/:path*",
        headers: [{ key: "Content-Security-Policy", value: "frame-ancestors *" }],
      },
    ];
  },
};

export default nextConfig;
