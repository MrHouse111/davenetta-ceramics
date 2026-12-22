import { siteConfig } from "@/config/siteConfig";
import { buildPageMetadata } from "@/lib/seo";
import { LegalView } from "@/views/LegalView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "terms",
  title: `Terms of Use | ${siteConfig.fullBrandName}`,
  description: `Terms of Use for ${siteConfig.legalName} corporate website and ceramic showroom catalog.`,
});

export default function EnTermsPage() {
  return <LegalView locale="en" type="terms" />;
}
