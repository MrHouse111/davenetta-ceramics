import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { BlogListView } from "@/views/BlogListView";

export const metadata = buildPageMetadata({
  locale: "sr",
  routeKey: "blog",
  title: `Stručni blog i saveti | ${siteConfig.fullBrandName}`,
  description: dictionaries.sr.blogPage.intro,
});

export default function BlogPage() {
  return <BlogListView locale="sr" />;
}
