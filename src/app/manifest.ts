import type { MetadataRoute } from "next";
import { publicIdentity } from "@/data/registry/identity";
import { homePageDescription } from "@/data/registry/page-seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: publicIdentity.name,
    short_name: publicIdentity.name,
    description: homePageDescription,
    lang: "en",
    start_url: "/",
    scope: "/",
    display: "standalone",
    theme_color: "#0b0d0f",
    background_color: "#0b0d0f",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
