import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ServicesView } from "@/views/ServicesView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "services",
  title: `Keramičarske usluge i hidroizolacija | ${siteConfig.fullBrandName}`,
  description: dictionaries.sr.servicesPage.intro,
});

export default function ServicesPage() {
  return <ServicesView locale="sr" />;
}
