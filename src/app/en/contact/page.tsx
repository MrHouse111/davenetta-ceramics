import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ContactView } from "@/views/ContactView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "contact",
  title: `Contact & Tenders | ${siteConfig.fullBrandName}`,
  description: dictionaries.en.contactPage.intro,
});

export default function EnContactPage() {
  return <ContactView locale="en" />;
}
