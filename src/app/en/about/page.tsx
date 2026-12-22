import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { AboutView } from "@/views/AboutView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "about",
  title: `About Us | ${siteConfig.fullBrandName}`,
  description: dictionaries.en.about.intro,
});

export default function EnAboutPage() {
  return <AboutView locale="en" />;
}
