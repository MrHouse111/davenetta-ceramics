import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ServicesView } from "@/views/ServicesView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "services",
  title: `Tiling Contracting & Waterproofing Services | ${siteConfig.fullBrandName}`,
  description: dictionaries.en.servicesPage.intro,
});

export default function EnServicesPage() {
  return <ServicesView locale="en" />;
}
