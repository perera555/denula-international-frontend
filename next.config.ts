import type { NextConfig } from "next";

// The Denula backend (https://github.com/perera555/denula-international-backend).
// Every /api/* request from the browser is proxied to it, so the backend's
// httpOnly "denula-login-token" cookie is set on this site's own domain and no CORS
// setup is needed on the backend.
const BACKEND_URL = (process.env.BACKEND_URL ?? "http://localhost:3200").replace(/\/$/, "");

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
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
  // pages renamed when the site followed the company's new structure
  async redirects() {
    return [
      { source: "/vehicles", destination: "/import", permanent: true },
      { source: "/gems", destination: "/export", permanent: true },
      { source: "/travel", destination: "/tours", permanent: true },
      { source: "/rentals", destination: "/transport", permanent: true },
      // directors and team are one page now (photos under /directors/* still load)
      { source: "/directors", destination: "/team", permanent: true },
    ];
  },
  // Browser security headers on every page
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },
};

export default nextConfig;
