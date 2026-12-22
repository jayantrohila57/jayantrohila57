import type { brandAssets } from "@/data/registry/svgl-assets";

export type Brand = keyof typeof brandAssets;

const domainBrands: Readonly<Partial<Record<string, Brand>>> = {
  "github.com": "github",
  "buymeacoffee.com": "buy-me-a-coffee",
  "gist.github.com": "github",
  "t.me": "telegram",
  "snapchat.com": "snapchat",
  "youtube.com": "youtube",
  "linkedin.com": "linkedin",
  "instagram.com": "instagram",
  "x.com": "x",
  "twitter.com": "x",
  "facebook.com": "facebook",
  "pinterest.com": "pinterest",
  "open.spotify.com": "spotify",
  "stackoverflow.com": "stack-overflow",
  "npmjs.com": "npm",
  "marketplace.visualstudio.com": "vscode",
  "vercel.com": "vercel",
};

export function brandForHref(href: string): Brand | undefined {
  if (!href.startsWith("https://")) return;
  const host = new URL(href).hostname.replace(/^www\./u, "");
  if (host.endsWith(".vercel.app")) return "vercel";
  return Object.hasOwn(domainBrands, host) ? domainBrands[host] : undefined;
}

const technologyBrands: Readonly<Partial<Record<string, Brand>>> = {
  html: "html",
  css: "css",
  "base ui": "base-ui",
  "node.js": "nodejs",
  fastify: "fastify",
  neon: "neon",
  ollama: "ollama",
  "google gemini": "gemini",
  "docker compose": "docker",
  pnpm: "pnpm",
  vitest: "vitest",
  playwright: "playwright",
  biome: "biome",
  grafana: "grafana",
  "react hook form": "react-hook-form",
  razorpay: "razorpay",
  mcp: "mcp",
  podman: "podman",
  "github actions": "github-actions",
  k6: "k6",
  opentelemetry: "opentelemetry",
  pino: "pino",
  prometheus: "prometheus",
  tempo: "tempo",
  loki: "loki",
  "grafana alloy": "grafana-alloy",
  coredns: "coredns",
  "auth.js": "authjs",
  "better auth": "better-auth",
  "drizzle orm": "drizzle",
  "next.js": "nextjs",
  postgresql: "postgresql",
  react: "react",
  "shadcn/ui": "shadcn",
  "tailwind css": "tailwind",
  "tanstack table": "tanstack",
  trpc: "trpc",
  turborepo: "turborepo",
  typescript: "typescript",
  vercel: "vercel",
  "vercel ai sdk": "vercel",
  zod: "zod",
};

export function brandForTechnology(name: string): Brand | undefined {
  const key = name.trim().toLowerCase();
  return Object.hasOwn(technologyBrands, key)
    ? technologyBrands[key]
    : undefined;
}
