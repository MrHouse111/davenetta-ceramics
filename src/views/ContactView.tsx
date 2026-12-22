import { ContactForm } from "@/components/contact/ContactForm";
import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/config/siteConfig";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/types/content";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";

interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const dict = getDictionary(locale);

  return (
    <SiteShell locale={locale}>
      <section className="bg-forest-950 py-14 text-travertine-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
            {dict.contactPage.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-tight font-semibold">
            {dict.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-travertine-100/90">
            {dict.contactPage.intro}
          </p>
        </div>
      </section>

      <section className="bg-travertine-50 py-12 sm:py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Leva kolona: Direktni podaci i mapa */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-travertine-200 bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-forest-950">
                {dict.contactPage.directContactTitle}
              </h2>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                      {dict.contactPage.phoneLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="text-base font-bold text-forest-950 hover:text-gold-700"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                      {dict.contactPage.emailLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={siteConfig.contact.emailHref}
                        className="text-base font-bold text-forest-950 hover:text-gold-700"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                      {dict.contactPage.areaLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink-800">
                      {siteConfig.contact.serviceArea[locale]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
                      {dict.contactPage.hoursLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink-800">
                      {siteConfig.contact.workingHours[locale]}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-travertine-200 pt-5">
                <span className="block text-xs font-semibold tracking-wider text-ink-500 uppercase">
                  {dict.contactPage.socialsLabel}
                </span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center border border-travertine-300 bg-travertine-50 px-4 py-2 text-xs font-bold tracking-wider text-forest-950 uppercase hover:border-forest-900"
                  >
                    Instagram ({siteConfig.socials.instagramHandle})
                  </a>
                  <a
                    href={siteConfig.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center border border-travertine-300 bg-travertine-50 px-4 py-2 text-xs font-bold tracking-wider text-forest-950 uppercase hover:border-forest-900"
                  >
                    TikTok
                  </a>
                </div>
              </div>
            </div>

            {/* Pravilno lokalizovana Google mapa (hl=sr ili hl=en) */}
            <div className="overflow-hidden border border-travertine-200 bg-white p-1.5">
              <iframe
                title={
                  locale === "sr"
                    ? "Mapa područja rada Davenetta Ceramics - Beograd"
                    : "Davenetta Ceramics service area map - Belgrade"
                }
                src={siteConfig.contact.mapEmbedUrl[locale]}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-72"
              />
            </div>
          </div>

          {/* Desna kolona: Klasična kontakt forma */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] animate-pulse border border-travertine-200 bg-white p-8" />
              }
            >
              <ContactForm locale={locale} />
            </Suspense>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
