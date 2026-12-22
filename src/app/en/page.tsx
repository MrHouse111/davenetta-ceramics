import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { HomeView } from "@/views/HomeView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "home",
  title: dictionaries.en.meta.siteTitle,
  description: dictionaries.en.meta.siteDescription,
});

export default function EnHomePage() {
  return <HomeView locale="en" />;
}
