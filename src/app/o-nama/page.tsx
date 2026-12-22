import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { AboutView } from "@/views/AboutView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "about",
  title: `O nama | ${siteConfig.fullBrandName}`,
  description: dictionaries.sr.about.intro,
});

export default function AboutPage() {
  return <AboutView locale="sr" />;
}
