import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ReferencesView } from "@/views/ReferencesView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "references",
  title: `Reference i izvedeni radovi | ${siteConfig.fullBrandName}`,
  description: dictionaries.sr.referencesPage.intro,
});

export default function ReferencesPage() {
  return <ReferencesView locale="sr" />;
}
