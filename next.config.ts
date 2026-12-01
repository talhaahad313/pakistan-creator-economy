import type { NextConfig } from "next";
import movedArticles from "./src/lib/content/redirects.json";

// Allow next/image to optimise images served from the project's Supabase
// Storage bucket. The host is derived from the public Supabase URL so no
// code change is needed when the project is connected.
const supabase = (() => {
  try {
    return process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: supabase
      ? [
          {
            // https in production; http only for the local stand-in (npm run dev:local).
            protocol: supabase.protocol === "http:" ? "http" : "https",
            hostname: supabase.hostname,
            port: supabase.port,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
    // The local stand-in serves images from 127.0.0.1, which the optimiser blocks by default.
    dangerouslyAllowLocalIP: supabase?.hostname === "127.0.0.1",
  },
  // The first version had two broad tabs. Old links still land somewhere useful.
  async redirects() {
    return [
      { source: "/latest", destination: "/news", permanent: true },
      { source: "/learn", destination: "/guides", permanent: true },
      // Articles whose address changed (for example guides that began as samples).
      ...Object.entries(movedArticles).map(([from, to]) => ({
        source: `/articles/${from}`,
        destination: `/articles/${to}`,
        permanent: true,
      })),
      // Style 6 is the real site (preview bar; remove with src/app/style).
      { source: "/style/6", destination: "/", permanent: false },
      { source: "/style", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
