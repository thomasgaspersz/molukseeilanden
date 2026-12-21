import type { MetadataRoute } from "next";
import { islands } from "@/content/islands";
import { articles } from "@/content/journal";
import { absoluteUrl, mainNav } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), priority: 1 },
    ...mainNav.map((n) => ({ url: absoluteUrl(n.href), priority: 0.9 })),
    ...islands.map((i) => ({ url: absoluteUrl(`/eilanden/${i.slug}`), priority: 0.8 })),
    ...articles.map((a) => ({ url: absoluteUrl(`/journal/${a.slug}`), lastModified: a.published, priority: 0.6 })),
    ...["/over-ons", "/contact", "/privacy"].map((p) => ({ url: absoluteUrl(p), priority: 0.3 })),
  ];
}
