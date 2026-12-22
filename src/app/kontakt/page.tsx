import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ContactView } from "@/views/ContactView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "contact",
  title: `Kontakt i ponude | ${siteConfig.fullBrandName}`,
  description: dictionaries.sr.contactPage.intro,
});

export default function ContactPage() {
  return <ContactView locale="sr" />;
}
