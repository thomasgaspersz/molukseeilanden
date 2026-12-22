import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  typedRoutes: true,
  // Eén canoniek domein: www en malukuislands.nl gaan permanent naar molukseeilanden.nl.
  async redirects() {
    return [
      // Overzichtsartikel gesplitst in aparte pagina's voor hotels en resorts (22-12-2026).
      { source: "/journal/hotels-resorts-molukken", destination: "/journal/hotels-molukken", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(www\\.)?malukuislands\\.nl" }],
        destination: "https://molukseeilanden.nl/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.molukseeilanden\\.nl" }],
        destination: "https://molukseeilanden.nl/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Previews en workers.dev nooit indexeren; alleen het eigen domein is productie.
        source: "/:path*",
        missing: [{ type: "host", value: "(www\\.)?molukseeilanden\\.nl" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Beelden zijn vooraf geoptimaliseerd (AVIF + WebP) en komen als statische assets van de edge.
  images: { unoptimized: true },
};

export default nextConfig;

// Maakt Cloudflare-bindings beschikbaar tijdens `next dev`.
initOpenNextCloudflareForDev();
