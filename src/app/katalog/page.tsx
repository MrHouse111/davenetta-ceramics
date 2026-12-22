import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { CatalogView } from "@/views/CatalogView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "catalog",
  title: `Izložbeni katalog pločica | ${siteConfig.fullBrandName}`,
  description: dictionaries.sr.catalogPage.intro,
});

export default function CatalogPage() {
  return <CatalogView locale="sr" />;
}
