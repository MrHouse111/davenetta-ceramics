import { SiteShell } from "@/components/layout/SiteShell";
import { getDictionary } from "@/i18n/dictionaries";
import { getBlogPostPath } from "@/i18n/routes";
import { getAllBlogPosts } from "@/lib/repositories/contentRepository";
import type { Locale } from "@/types/content";
import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogListViewProps {
  locale: Locale;
}

export async function BlogListView({ locale }: BlogListViewProps) {
  const dict = getDictionary(locale);
  const posts = await getAllBlogPosts();

  return (
    <SiteShell locale={locale}>
      <section className="bg-forest-950 py-14 text-travertine-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
            {dict.blogPage.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-tight font-semibold">
            {dict.blogPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-travertine-100/90">
            {dict.blogPage.intro}
          </p>
        </div>
      </section>

      <section className="bg-travertine-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const postHref = getBlogPostPath(post.slug, locale);
              return (
                <article
                  key={post.slug}
                  className="group flex flex-col border border-travertine-200 bg-white transition-shadow hover:shadow-md"
                >
                  <Link
                    href={postHref}
                    className="relative aspect-[16/10] overflow-hidden bg-travertine-100"
                  >
                    <Image
                      src={post.heroImage}
                      alt={post.title[locale]}
                      width={800}
                      height={500}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-forest-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                      {post.category[locale]}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-ink-500">
                        <Clock className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
                        <span>
                          {post.readingMinutes} {dict.blogPage.readTime}
                        </span>
                      </div>

                      <h2 className="mt-2 text-lg leading-snug font-bold text-forest-950 group-hover:text-forest-800">
                        <Link href={postHref}>{post.title[locale]}</Link>
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                        {post.excerpt[locale]}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-travertine-200 pt-4">
                      <Link
                        href={postHref}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-forest-900 uppercase hover:text-gold-700"
                      >
                        <span>{dict.blogPage.readArticle}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
