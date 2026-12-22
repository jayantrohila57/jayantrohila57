import { createMDX } from "fumadocs-mdx/next";
import { isIndexingEnabled } from "./src/lib/seo/indexing.mjs";

/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://va.vercel-scripts.com",
    ].join("; "),
  },
];

const config = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/:path*", headers: securityHeaders },
      ...(isIndexingEnabled()
        ? [
            // A production deployment URL or an accidental alias is not canonical.
            {
              source: "/:path*",
              missing: [{ type: "host", value: "jayantrohila\\.com" }],
              headers: noindex,
            },
            ...[
              "/mira-lab/:path*",
              "/subscriptions/:path*",
              "/api/:path*",
              "/resume.pdf",
              "/sw.js",
            ].map((source) => ({
              source,
              headers: noindex,
            })),
          ]
        : [{ source: "/:path*", headers: noindex }]),
    ];
  },
  async redirects() {
    return [
      {
        source: "/work/env-manager",
        destination: "/work/loftlancer",
        permanent: true,
      },
      {
        source: "/work/e-commerce",
        destination: "/work/lucsum",
        permanent: true,
      },
      { source: "/work/taskflow", destination: "/work", permanent: true },
      { source: "/work/image-editor", destination: "/work", permanent: true },
      { source: "/work/libyui", destination: "/work", permanent: true },
      { source: "/work/patternlab", destination: "/work", permanent: true },
      { source: "/work/inkly-cms", destination: "/work", permanent: true },
      { source: "/about/overview", destination: "/about", permanent: true },
      {
        source: "/career/timeline",
        destination: "/experience",
        permanent: true,
      },
      {
        source: "/career/education",
        destination: "/education",
        permanent: true,
      },
      { source: "/work/projects", destination: "/work", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/blog", destination: "/writing", permanent: true },
      {
        source: "/engineering",
        destination: "/writing#engineering",
        permanent: true,
      },
      {
        source: "/experiments",
        destination: "/work?type=personal#lab",
        permanent: true,
      },
      { source: "/work/case-studies", destination: "/work", permanent: true },
      {
        source: "/work/case-studies/:slug",
        destination: "/work/:slug",
        permanent: true,
      },
      {
        source: "/work/skills",
        destination: "/writing#engineering",
        permanent: true,
      },
      { source: "/interests", destination: "/personal", permanent: true },
      { source: "/changelog", destination: "/updates", permanent: true },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(config);
