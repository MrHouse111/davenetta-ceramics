import { SiteShell } from "@/components/layout/SiteShell";
import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath } from "@/i18n/routes";
import {
  getCompanyServices,
  getServiceFaqs,
  getWorkProcessSteps,
} from "@/lib/repositories/contentRepository";
import type { Locale } from "@/types/content";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ServicesViewProps {
  locale: Locale;
}

export async function ServicesView({ locale }: ServicesViewProps) {
  const dict = getDictionary(locale);
  const [services, steps, faqs] = await Promise.all([
    getCompanyServices(),
    getWorkProcessSteps(),
    getServiceFaqs(),
  ]);

  return (
    <SiteShell locale={locale}>
      {/* Zaglavlje stranice usluga */}
      <section className="bg-forest-950 py-14 text-travertine-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
            {dict.servicesPage.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-tight font-semibold">
            {dict.servicesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-travertine-100/90 sm:text-lg">
            {dict.servicesPage.intro}
          </p>
        </div>
      </section>

      {/* Detaljan prikaz sve 4 izvođačke usluge sa sidrima */}
      <section className="border-b border-travertine-200 bg-travertine-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:space-y-16 lg:px-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="grid grid-cols-1 items-center gap-8 border border-travertine-200 bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="aspect-[16/11] overflow-hidden bg-travertine-100">
                  <Image
                    src={service.image}
                    alt={service.title[locale]}
                    width={1200}
                    height={825}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3">
                  <span className="font-serif text-2xl font-bold text-gold-700">
                    {service.number}
                  </span>
                  <span className="text-xs font-bold tracking-[0.16em] text-ink-500 uppercase">
                    {service.subtitle[locale]}
                  </span>
                </div>

                <h2 className="mt-2 text-2xl font-bold text-forest-950 sm:text-3xl">
                  {service.title[locale]}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                  {service.description[locale]}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {service.features.map((feat) => (
                    <li
                      key={feat[locale]}
                      className="flex items-start gap-2 text-xs text-ink-800 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-forest-800"
                        aria-hidden="true"
                      />
                      <span>{feat[locale]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href={`${getRoutePath("contact", locale)}?tema=${encodeURIComponent(
                      service.title[locale]
                    )}`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-forest-900 px-5 py-2.5 text-xs font-bold tracking-wider text-travertine-50 uppercase transition-colors hover:bg-forest-800"
                  >
                    <span>{dict.servicesPage.inquireService}</span>
                    <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Faze izvođenja */}
      <section className="border-b border-travertine-200 bg-travertine-100 py-14 sm:py-20">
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

      {/* Stručna česta pitanja (FAQ) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.65rem,1.25rem+1.4vw,2.4rem)] font-semibold text-forest-950">
            {dict.servicesPage.faqTitle}
          </h2>
          <div className="mt-8 divide-y divide-travertine-200 border-y border-travertine-200">
            {faqs.map((faq) => (
              <article key={faq.question[locale]} className="py-6">
                <h3 className="text-base font-bold text-forest-950 sm:text-lg">
                  {faq.question[locale]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:text-base">
                  {faq.answer[locale]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
