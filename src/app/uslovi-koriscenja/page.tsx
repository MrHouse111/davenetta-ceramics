import { siteConfig } from "@/config/siteConfig";
import { buildPageMetadata } from "@/lib/seo";
import { LegalView } from "@/views/LegalView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "terms",
  title: `Uslovi korišćenja | ${siteConfig.fullBrandName}`,
  description: `Uslovi korišćenja korporativnog veb-sajta i izložbenog kataloga kompanije ${siteConfig.legalName}.`,
});

export default function TermsPage() {
  return <LegalView locale="sr" type="terms" />;
}
