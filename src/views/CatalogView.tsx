import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { SiteShell } from "@/components/layout/SiteShell";
import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath } from "@/i18n/routes";
import { getCatalogProducts, getTileCategories } from "@/lib/repositories/contentRepository";
import type { Locale } from "@/types/content";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface CatalogViewProps {
  locale: Locale;
}

export async function CatalogView({ locale }: CatalogViewProps) {
  const dict = getDictionary(locale);
  const [categories, products] = await Promise.all([
    getTileCategories(),
    getCatalogProducts(),
  ]);

  return (
    <SiteShell locale={locale}>
      <section className="bg-forest-950 py-14 text-travertine-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
            {dict.catalogPage.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-tight font-semibold">
            {dict.catalogPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-travertine-100/90">
            {dict.catalogPage.intro}
          </p>
        </div>
      </section>

      <section className="bg-travertine-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CatalogBrowser locale={locale} categories={categories} products={products} />

          {/* B2B napomena za arhitekte i investitore */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border border-forest-900/20 bg-travertine-100 p-6 sm:flex-row sm:items-center sm:p-8">
            <p className="max-w-2xl text-sm leading-relaxed font-medium text-forest-950">
              {dict.catalogPage.noteBanner}
            </p>
            <Link
              href={getRoutePath("contact", locale)}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 bg-forest-900 px-5 py-2.5 text-xs font-bold tracking-wider text-travertine-50 uppercase hover:bg-forest-800"
            >
              <span>{dict.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
