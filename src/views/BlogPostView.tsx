import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/config/siteConfig";
import { getDictionary } from "@/i18n/dictionaries";
import { getBlogPostPath, getRoutePath } from "@/i18n/routes";
import { getRelatedBlogPosts } from "@/lib/repositories/contentRepository";
import type { BlogPost, Locale } from "@/types/content";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogPostViewProps {
  locale: Locale;
  post: BlogPost;
}

export async function BlogPostView({ locale, post }: BlogPostViewProps) {
  const dict = getDictionary(locale);
  const relatedPosts = await getRelatedBlogPosts(post.slug, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title[locale],
    description: post.excerpt[locale],
    image: `${siteConfig.domain}${post.heroImage}`,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.fullBrandName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.fullBrandName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.domain}/brand/davenetta-icon-512.png`,
      },
    },
  };

  return (
    <SiteShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Zaglavlje članka bez javnog izlaganja admin naloga */}
      <section className="bg-forest-950 py-12 text-travertine-50 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href={getRoutePath("blog", locale)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-bold tracking-wider text-gold-300 uppercase hover:text-gold-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.blogPage.backToBlog}</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-travertine-200/85 uppercase">
            <span className="border border-gold-400/40 px-2.5 py-1 text-gold-300">
              {post.category[locale]}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {post.readingMinutes} {dict.blogPage.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(1.85rem,1.35rem+2vw,3rem)] leading-tight font-semibold text-travertine-50">
            {post.title[locale]}
          </h1>
        </div>
      </section>

      {/* Sadržaj vodiča */}
      <article className="border-b border-travertine-200 bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/10] overflow-hidden border border-travertine-200 bg-travertine-100">
            <Image
              src={post.heroImage}
              alt={post.title[locale]}
              width={1200}
              height={750}
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mt-8 text-base leading-relaxed font-medium text-forest-950 sm:text-lg">
            {post.intro[locale]}
          </p>

          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading[locale]} className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-forest-950">
                  {section.heading[locale]}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p[locale]} className="text-base leading-relaxed text-ink-600">
                    {p[locale]}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 border-l-2 border-gold-500 bg-travertine-50 p-5">
                    {section.bullets.map((b) => (
                      <li
                        key={b[locale]}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-800"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest-800"
                          aria-hidden="true"
                        />
                        <span>{b[locale]}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Ključni savet iz prakse */}
          <div className="mt-10 border border-forest-900/20 bg-forest-950 p-6 text-travertine-50 sm:p-8">
            <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">
              {dict.blogPage.keyTakeawayTitle}
            </span>
            <p className="mt-2 text-sm leading-relaxed text-travertine-100 sm:text-base">
              {post.keyTakeaway[locale]}
            </p>
            <div className="mt-5">
              <Link
                href={getRoutePath("contact", locale)}
                className="inline-flex min-h-[44px] items-center gap-2 bg-gold-500 px-5 py-2.5 text-xs font-bold tracking-wider text-forest-950 uppercase hover:bg-gold-400"
              >
                <span>{dict.nav.cta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Povezani članci */}
      <section className="bg-travertine-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-forest-950">
            {dict.blogPage.relatedTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={getBlogPostPath(rel.slug, locale)}
                className="flex flex-col justify-between border border-travertine-200 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-gold-700 uppercase">
                    {rel.category[locale]}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-forest-950">
                    {rel.title[locale]}
                  </h3>
                </div>
                <span className="mt-4 text-xs font-bold text-forest-900 uppercase">
                  {dict.blogPage.readArticle} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
