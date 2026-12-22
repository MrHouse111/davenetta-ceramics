import { siteConfig } from "@/config/siteConfig";
import { buildPageMetadata } from "@/lib/seo";
import { LegalView } from "@/views/LegalView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "privacy",
  title: `Politika privatnosti | ${siteConfig.fullBrandName}`,
  description: `Politika privatnosti i zaštita podataka posetilaca veb-sajta kompanije ${siteConfig.legalName}.`,
});

export default function PrivacyPage() {
  return <LegalView locale="sr" type="privacy" />;
}
