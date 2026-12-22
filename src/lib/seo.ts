import { siteConfig } from "@/config/siteConfig";
import { getBlogPostPath, getRoutePath, type RouteKey } from "@/i18n/routes";
import type { Locale } from "@/types/content";
import type { Metadata } from "next";

interface PageMetaOptions {
  locale: Locale;
  routeKey: RouteKey;
  title: string;
  description: string;
}

export function buildPageMetadata({
  locale,
  routeKey,
  title,
  description,
}: PageMetaOptions): Metadata {
  const srPath = getRoutePath(routeKey, "sr");
  const enPath = getRoutePath(routeKey, "en");
  const canonicalPath = locale === "sr" ? srPath : enPath;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.domain}${canonicalPath}`,
      languages: {
        "sr-RS": `${siteConfig.domain}${srPath}`,
        en: `${siteConfig.domain}${enPath}`,
        "x-default": `${siteConfig.domain}${srPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.domain}${canonicalPath}`,
      siteName: siteConfig.fullBrandName,
      locale: locale === "sr" ? "sr_RS" : "en_US",
      type: "website",
      images: [
        {
          url: `${siteConfig.domain}/images/editorial/hero-architecture.webp`,
          width: 1600,
          height: 1000,
          alt: siteConfig.fullBrandName,
        },
      ],
    },
  };
}

export function buildBlogPostMetadata(
  locale: Locale,
  slug: string,
  title: string,
  description: string,
  heroImage: string
): Metadata {
  const srPath = getBlogPostPath(slug, "sr");
  const enPath = getBlogPostPath(slug, "en");
  const canonicalPath = locale === "sr" ? srPath : enPath;

  return {
    title: `${title} | ${siteConfig.fullBrandName}`,
    description,
    alternates: {
      canonical: `${siteConfig.domain}${canonicalPath}`,
      languages: {
        "sr-RS": `${siteConfig.domain}${srPath}`,
        en: `${siteConfig.domain}${enPath}`,
        "x-default": `${siteConfig.domain}${srPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.domain}${canonicalPath}`,
      siteName: siteConfig.fullBrandName,
      locale: locale === "sr" ? "sr_RS" : "en_US",
      type: "article",
      images: [
        {
          url: `${siteConfig.domain}${heroImage}`,
          alt: title,
        },
      ],
    },
  };
}
