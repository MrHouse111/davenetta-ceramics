import { siteConfig } from "@/config/siteConfig";
import { blogPosts } from "@/data/blog";
import { ROUTE_PATHS, type RouteKey } from "@/i18n/routes";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;
  const now = new Date();

  const staticKeys = Object.keys(ROUTE_PATHS) as RouteKey[];

  const staticEntries: MetadataRoute.Sitemap = staticKeys.flatMap((key) => {
    const srUrl = `${baseUrl}${ROUTE_PATHS[key].sr}`;
    const enUrl = `${baseUrl}${ROUTE_PATHS[key].en}`;
    const priority = key === "home" ? 1.0 : key === "services" || key === "catalog" ? 0.9 : 0.8;

    return [
      {
        url: srUrl,
        lastModified: now,
        changeFrequency: "weekly",
        priority,
        alternates: {
          languages: {
            "sr-RS": srUrl,
            en: enUrl,
          },
        },
      },
      {
        url: enUrl,
        lastModified: now,
        changeFrequency: "weekly",
        priority: Number((priority - 0.05).toFixed(2)),
        alternates: {
          languages: {
            "sr-RS": srUrl,
            en: enUrl,
          },
        },
      },
    ];
  });

  const blogEntries: MetadataRoute.Sitemap = blogPosts.flatMap((post) => {
    const srUrl = `${baseUrl}/blog/${post.slug}`;
    const enUrl = `${baseUrl}/en/blog/${post.slug}`;
    const mod = new Date(post.publishedAt);

    return [
      {
        url: srUrl,
        lastModified: mod,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: {
          languages: {
            "sr-RS": srUrl,
            en: enUrl,
          },
        },
      },
      {
        url: enUrl,
        lastModified: mod,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            "sr-RS": srUrl,
            en: enUrl,
          },
        },
      },
    ];
  });

  return [...staticEntries, ...blogEntries];
}
