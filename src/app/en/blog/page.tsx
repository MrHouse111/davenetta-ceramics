import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { BlogListView } from "@/views/BlogListView";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "blog",
  title: `Technical Tiling Insights & Guides | ${siteConfig.fullBrandName}`,
  description: dictionaries.en.blogPage.intro,
});

export default function EnBlogPage() {
  return <BlogListView locale="en" />;
}
