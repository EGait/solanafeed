import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Basic security headers on every page.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Stop other sites from loading SolanaFeed in a hidden frame (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          // Browsers must not guess file types.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Send only our domain, not full URLs, to outside sites.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
