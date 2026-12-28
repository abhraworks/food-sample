import type { MetadataRoute } from "next";
import { menuItems } from "@/lib/menu";
import { liveConcepts, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/+$/, "");

  const pages: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/book`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${base}/menu`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/occasions`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/house`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${base}/concepts`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/contact`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${base}/privacy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  const menuPages: MetadataRoute.Sitemap = menuItems.map((item) => ({
    url: `${base}/menu/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const conceptDemos: MetadataRoute.Sitemap = liveConcepts.map((concept) => ({
    url: `${base}${concept.href}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...menuPages, ...conceptDemos];
}
