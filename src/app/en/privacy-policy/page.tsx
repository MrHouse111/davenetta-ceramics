import { siteConfig } from "@/config/siteConfig";
import { buildPageMetadata } from "@/lib/seo";
import { LegalView } from "@/views/LegalView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "privacy",
  title: `Privacy Policy | ${siteConfig.fullBrandName}`,
  description: `Privacy Policy for visitors of ${siteConfig.legalName} corporate website.`,
});

export default function EnPrivacyPage() {
  return <LegalView locale="en" type="privacy" />;
}
