import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { HomeView } from "@/views/HomeView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "home",
  title: dictionaries.sr.meta.siteTitle,
  description: dictionaries.sr.meta.siteDescription,
});

export default function HomePage() {
  return <HomeView locale="sr" />;
}
