import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ReferencesView } from "@/views/ReferencesView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "references",
  title: `Completed Projects & Portfolio | ${siteConfig.fullBrandName}`,
  description: dictionaries.en.referencesPage.intro,
});

export default function EnReferencesPage() {
  return <ReferencesView locale="en" />;
}
