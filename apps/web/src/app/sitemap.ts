import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { allTags, categories, games } from "@/lib/games";
import { testDevelopers } from "@/lib/developers";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.siteUrl;
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/games`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...["categories", "trending", "new", "popular", "playable"].map((slug) => ({
      url: `${base}/${slug}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.85
    })),
    ...categories.map((c) => ({
      url: `${base}/games/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    ...games.map((g) => ({
      url: `${base}/game/${g.slug}`,
      lastModified: new Date(g.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9
    })),
    ...allTags().map((tag) => ({
      url: `${base}/tag/${tag}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6
    })),
    { url: `${base}/developer`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...testDevelopers.map((d) => ({
      url: `${base}/developer/${d.username}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6
    })),
    { url: `${base}/login`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/register`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    ...["about", "contact", "privacy", "terms", "cookies", "dmca"].map((slug) => ({
      url: `${base}/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4
    }))
  ];
}
