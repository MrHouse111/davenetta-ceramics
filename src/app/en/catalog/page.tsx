import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { CatalogView } from "@/views/CatalogView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "catalog",
  title: `Ceramic Tile Showroom Catalog | ${siteConfig.fullBrandName}`,
  description: dictionaries.en.catalogPage.intro,
});

export default function EnCatalogPage() {
  return <CatalogView locale="en" />;
}
