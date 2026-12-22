import { SiteShell } from "@/components/layout/SiteShell";
import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath } from "@/i18n/routes";
import { getWorkProcessSteps } from "@/lib/repositories/contentRepository";
import type { Locale } from "@/types/content";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface AboutViewProps {
  locale: Locale;
}

export async function AboutView({ locale }: AboutViewProps) {
  const dict = getDictionary(locale);
  const steps = await getWorkProcessSteps();

  return (
    <SiteShell locale={locale}>
      {/* Zaglavlje stranice sa garantovanim tamnim kontrastom */}
      <section className="bg-forest-950 py-14 text-travertine-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
            {dict.about.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-tight font-semibold">
            {dict.about.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-travertine-100/90 sm:text-lg">
            {dict.about.intro}
          </p>
        </div>
      </section>

      {/* Priča o pristupu i B2B/B2C standardima */}
      <section className="border-b border-travertine-200 bg-travertine-50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[clamp(1.65rem,1.25rem+1.4vw,2.4rem)] font-semibold text-forest-950">
              {dict.about.storyTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600 sm:text-base">
              {dict.about.storyP1}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-600 sm:text-base">
              {dict.about.storyP2}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={getRoutePath("references", locale)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-forest-900 px-6 py-3 text-xs font-bold tracking-wider text-travertine-50 uppercase hover:bg-forest-800"
              >
                <span>{dict.home.referencesLink}</span>
                <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
              </Link>
              <Link
                href={getRoutePath("contact", locale)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-forest-900 bg-white px-6 py-3 text-xs font-bold tracking-wider text-forest-950 uppercase hover:bg-travertine-100"
              >
                <span>{dict.nav.cta}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-travertine-300 bg-white p-2 shadow-sm">
              <Image
                src="/images/editorial/b2b-commercial.webp"
                alt={dict.about.storyTitle}
                width={1600}
                height={1000}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Četiri stuba kvaliteta */}
      <section className="border-b border-travertine-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.65rem,1.25rem+1.4vw,2.4rem)] font-semibold text-forest-950">
            {dict.about.valuesTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.about.values.map((val, idx) => (
              <article
                key={val.title}
                className="border border-travertine-200 bg-travertine-50 p-6"
              >
                <span className="font-serif text-xl font-bold text-gold-700">0{idx + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-forest-950">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{val.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Metodologija u 4 koraka */}
      <section className="bg-travertine-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.65rem,1.25rem+1.4vw,2.4rem)] font-semibold text-forest-950">
            {dict.home.processTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className="border border-travertine-300 bg-white p-6">
                <span className="font-serif text-2xl font-bold text-gold-700">{s.step}</span>
                <h3 className="mt-3 text-base font-bold text-forest-950">{s.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {s.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
