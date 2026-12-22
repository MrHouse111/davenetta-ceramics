import type { Locale } from "@/types/content";

// Centralno mapiranje svih ruta između srpske (korenske) i engleske (/en) verzije sajta
export type RouteKey =
  | "home"
  | "about"
  | "services"
  | "catalog"
  | "references"
  | "blog"
  | "contact"
  | "privacy"
  | "terms";

export const ROUTE_PATHS: Record<RouteKey, Record<Locale, string>> = {
  home: { sr: "/", en: "/en" },
  about: { sr: "/o-nama", en: "/en/about" },
  services: { sr: "/usluge", en: "/en/services" },
  catalog: { sr: "/katalog", en: "/en/catalog" },
  references: { sr: "/reference", en: "/en/references" },
  blog: { sr: "/blog", en: "/en/blog" },
  contact: { sr: "/kontakt", en: "/en/contact" },
  privacy: { sr: "/politika-privatnosti", en: "/en/privacy-policy" },
  terms: { sr: "/uslovi-koriscenja", en: "/en/terms-of-use" },
};

export function getRoutePath(key: RouteKey, locale: Locale): string {
  return ROUTE_PATHS[key][locale];
}

export function getBlogPostPath(slug: string, locale: Locale): string {
  return locale === "sr" ? `/blog/${slug}` : `/en/blog/${slug}`;
}

// Precizno prevođenje trenutne URL putanje pri kliku na SR | EN prekidač u zaglavlju
export function translatePathname(pathname: string, targetLocale: Locale): string {
  const clean = pathname.replace(/\/+$/, "") || "/";

  // Provera pojedinačnih blog članaka (/blog/[slug] <-> /en/blog/[slug])
  if (clean.startsWith("/blog/")) {
    const slug = clean.slice("/blog/".length);
    return getBlogPostPath(slug, targetLocale);
  }
  if (clean.startsWith("/en/blog/")) {
    const slug = clean.slice("/en/blog/".length);
    return getBlogPostPath(slug, targetLocale);
  }

  // Provera statičkih stranica
  for (const key of Object.keys(ROUTE_PATHS) as RouteKey[]) {
    const pair = ROUTE_PATHS[key];
    if (pair.sr === clean || pair.en === clean) {
      return pair[targetLocale];
    }
  }

  return targetLocale === "sr" ? "/" : "/en";
}
