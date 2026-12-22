import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/config/siteConfig";
import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath } from "@/i18n/routes";
import {
  getCompanyServices,
  getFeaturedCatalogProducts,
  getFeaturedReferenceProjects,
  getWorkProcessSteps,
} from "@/lib/repositories/contentRepository";
import type { Locale } from "@/types/content";
import { ArrowRight, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HomeViewProps {
  locale: Locale;
}

export async function HomeView({ locale }: HomeViewProps) {
  const dict = getDictionary(locale);
  const [services, featuredProducts, featuredReferences, processSteps] = await Promise.all([
    getCompanyServices(),
    getFeaturedCatalogProducts(6),
    getFeaturedReferenceProjects(6),
    getWorkProcessSteps(),
  ]);

  return (
    <SiteShell locale={locale}>
      {/* 1. ARHITEKTONSKI HERO (stabilan svh na mobilnom, fetchpriority="high", garantovan kontrast) */}
      <section className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-forest-950 text-travertine-50">
        <div className="absolute inset-0">
          <Image
            src="/images/editorial/hero-architecture.webp"
            alt={dict.home.heroTitle}
            width={1600}
            height={1000}
            priority
            fetchPriority="high"
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />
          {/* Kontrolisani višeslojni tamni arhitektonski sloj za 100% čitljivost teksta na svim ekranima */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-forest-950/94 via-forest-950/80 to-forest-950/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-gold-400/40 bg-forest-950/70 px-3 py-1.5 text-[11px] font-bold tracking-[0.2em] text-gold-300 uppercase backdrop-blur-xs">
              <span>{dict.home.eyebrow}</span>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2rem,1.35rem+2.8vw,3.9rem)] leading-[1.1] font-semibold tracking-tight text-travertine-50">
              {dict.home.heroTitle}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-travertine-100/90 sm:text-lg">
              {dict.home.heroSubtitle}
            </p>

            {/* Hero CTA grupa (puna širina na malim telefonima za lak dodir palcem) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={getRoutePath("contact", locale)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-gold-500 px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-forest-950 uppercase transition-colors hover:bg-gold-400"
              >
                <span>{dict.home.heroPrimaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={getRoutePath("catalog", locale)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-travertine-50/40 bg-forest-950/55 px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-travertine-50 uppercase backdrop-blur-xs transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <span>{dict.home.heroSecondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Traka tehničkih standarda u dnu Hero sekcije */}
        <div className="relative border-t border-travertine-50/15 bg-forest-950/85 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-travertine-50/10 sm:grid-cols-4 sm:divide-y-0">
            {dict.home.standards.map((std) => (
              <div key={std.value} className="px-4 py-4 sm:px-6 sm:py-5">
                <span className="block font-serif text-xl font-bold text-gold-400 sm:text-2xl">
                  {std.value}
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-travertine-200/85">
                  {std.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TRI SEGMENTA POSLOVANJA (B2C, KOMERCIJALNI, B2B INVESTITORI) */}
      <section className="border-b border-travertine-200 bg-travertine-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-semibold text-forest-950">
              {dict.home.pillarsTitle}
            </h2>
            <p className="mt-2 text-base text-ink-600">{dict.home.pillarsSubtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dict.home.pillars.map((pillar) => (
              <article
                key={pillar.tag}
                className="border border-travertine-200 bg-white p-6 sm:p-8"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-gold-700 uppercase">
                  {pillar.tag}
                </span>
                <h3 className="mt-3 text-xl font-bold text-forest-950">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. IZVOĐAČKE USLUGE (visoki kontrast — potpuna eliminacija starog belog teksta na sivoj podlozi) */}
      <section className="border-b border-travertine-200 bg-travertine-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-gold-700 uppercase">
                {dict.home.servicesEyebrow}
              </span>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-semibold text-forest-950">
                {dict.home.servicesTitle}
              </h2>
            </div>
            <Link
              href={getRoutePath("services", locale)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-bold tracking-[0.14em] text-forest-900 uppercase hover:text-gold-700"
            >
              <span>{dict.home.servicesLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between border border-travertine-300/80 bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-travertine-200 pb-4">
                    <span className="font-serif text-2xl font-bold text-gold-700">
                      {service.number}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                      {service.subtitle[locale]}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-forest-950">
                    {service.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {service.description[locale]}
                  </p>

                  <ul className="mt-5 space-y-2 text-xs text-ink-800 sm:text-sm">
                    {service.features.slice(0, 3).map((feat) => (
                      <li key={feat[locale]} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest-800"
                          aria-hidden="true"
                        />
                        <span>{feat[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`${getRoutePath("services", locale)}#${service.id}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-forest-900 uppercase hover:text-gold-700"
                  >
                    <span>{locale === "sr" ? "Detaljnije o poziciji" : "Technical details"}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. IZDVOJENE KOLEKCIJE IZ IZLOŽBENOG KATALOGA */}
      <section className="content-auto border-b border-travertine-200 bg-travertine-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-gold-700 uppercase">
                {dict.home.catalogEyebrow}
              </span>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-semibold text-forest-950">
                {dict.home.catalogTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-600 sm:text-base">
                {dict.home.catalogSubtitle}
              </p>
            </div>
            <Link
              href={getRoutePath("catalog", locale)}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 bg-forest-900 px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-travertine-50 uppercase transition-colors hover:bg-forest-800"
            >
              <span>{dict.home.catalogLink}</span>
              <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col border border-travertine-200 bg-white"
              >
                <Link
                  href={getRoutePath("catalog", locale)}
                  className="relative aspect-square overflow-hidden bg-travertine-100"
                >
                  <Image
                    src={product.image}
                    alt={product.name[locale]}
                    width={600}
                    height={600}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-forest-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                    {product.dimensions}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-gold-700 uppercase">
                      {product.look[locale]}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-forest-950">
                      {product.name[locale]}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-600">
                      {product.shortDescription[locale]}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-travertine-200 pt-3 text-xs">
                    <span className="font-medium text-ink-500">
                      {product.finish[locale]} • {product.slipResistance}
                    </span>
                    <Link
                      href={`${getRoutePath("contact", locale)}?model=${encodeURIComponent(
                        `${product.name[locale]} (${product.sku})`
                      )}`}
                      className="inline-flex min-h-[36px] items-center gap-1 font-bold text-forest-900 uppercase hover:text-gold-700"
                    >
                      <span>{locale === "sr" ? "Pošalji upit" : "Inquire"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ODABRANE REFERENCE SA TERENA */}
      <section className="content-auto border-b border-travertine-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-gold-700 uppercase">
                {dict.home.referencesEyebrow}
              </span>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-semibold text-forest-950">
                {dict.home.referencesTitle}
              </h2>
            </div>
            <Link
              href={getRoutePath("references", locale)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-bold tracking-[0.14em] text-forest-900 uppercase hover:text-gold-700"
            >
              <span>{dict.home.referencesLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredReferences.map((ref) => (
              <Link
                key={ref.id}
                href={getRoutePath("references", locale)}
                className="group flex flex-col border border-travertine-200 bg-travertine-50 transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-travertine-200">
                  <Image
                    src={ref.image}
                    alt={ref.title[locale]}
                    width={ref.width}
                    height={ref.height}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-forest-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                    {ref.categoryLabel[locale]}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-forest-950 group-hover:text-forest-800">
                    {ref.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                    {ref.scope[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. METODOLOGIJA RADA U 4 FAZE */}
      <section className="bg-forest-950 py-16 text-travertine-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
              {dict.home.processEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-semibold text-travertine-50">
              {dict.home.processTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="border border-travertine-50/15 bg-forest-900/50 p-6"
              >
                <span className="font-serif text-3xl font-bold text-gold-400">{step.step}</span>
                <h3 className="mt-4 text-lg font-bold text-travertine-50">
                  {step.title[locale]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-travertine-200/85">
                  {step.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ZAVRŠNI KONTAKT BANER */}
      <section className="border-t border-travertine-200 bg-travertine-100 py-14 sm:py-18">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[clamp(1.6rem,1.25rem+1.3vw,2.25rem)] font-semibold text-forest-950">
              {dict.home.ctaBannerTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600 sm:text-base">
              {dict.home.ctaBannerText}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-forest-900 bg-white px-6 py-3 text-xs font-bold tracking-wider text-forest-950 uppercase transition-colors hover:bg-travertine-50"
            >
              <Phone className="h-4 w-4 text-gold-700" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <Link
              href={getRoutePath("contact", locale)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-forest-900 px-6 py-3 text-xs font-bold tracking-wider text-travertine-50 uppercase transition-colors hover:bg-forest-800"
            >
              <span>{dict.home.ctaBannerButton}</span>
              <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
