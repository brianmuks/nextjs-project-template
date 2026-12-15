import type { NextConfig } from "next";

// Hosts next/image may optimise, as a comma-separated list, e.g.
// "abc123.supabase.co,cdn.example.com". Allowing every host ("**") lets
// anyone use the image optimiser as a free proxy and run up your bill.
const imageHosts = (process.env.NEXT_PUBLIC_IMAGE_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

// Baseline security headers. The CSP below only restricts framing, base URIs,
// form targets and plugins, so it doesn't break Next's inline scripts or MUI's
// inline styles. Tighten script-src/style-src with nonces once the app needs it:
// https://nextjs.org/docs/app/guides/content-security-policy
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Add "; includeSubDomains; preload" only once every subdomain serves HTTPS:
  // preloading is hard to undo.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Don't follow redirects, so an allowed host can't bounce the optimiser elsewhere.
    maximumRedirects: 0,
    remotePatterns: imageHosts.map((hostname) => ({
      protocol: "https" as const,
      hostname,
    })),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
