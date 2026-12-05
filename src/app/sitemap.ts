import type { MetadataRoute } from "next";

import { services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/leistungen", "/angebote", "/anfrage"];
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      priority: path === "" ? 1 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${site.url}/leistungen/${s.slug}`,
      priority: 0.7,
    })),
  ];
}
