import { siteConfig } from "@/config/siteConfig";
import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath } from "@/i18n/routes";
import type { Locale } from "@/types/content";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-gold-500/50 bg-forest-950 pb-20 text-travertine-100 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Kolona 1: O brendu i društvene mreže */}
          <div className="lg:col-span-4">
            <Link href={getRoutePath("home", locale)} className="inline-flex items-center gap-3">
              <Image
                src="/brand/davenetta-logo.svg"
                alt={siteConfig.fullBrandName}
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 shrink-0 border border-gold-500/30"
              />
              <div>
                <span className="block text-base font-bold tracking-[0.18em] text-travertine-50">
                  {siteConfig.brandName}
                </span>
                <span className="block text-[11px] font-semibold tracking-[0.26em] text-gold-400">
                  {siteConfig.brandSubtitle}
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-travertine-200/85">
              {dict.footer.tagline}
            </p>

            {/* Društvene mreže (čisti linkovi bez preklapanja ikonica) */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-travertine-50/15 bg-forest-900/60 px-3.5 py-2 text-xs font-semibold tracking-wider text-travertine-50 transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <span>Instagram</span>
              </a>
              <a
                href={siteConfig.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-travertine-50/15 bg-forest-900/60 px-3.5 py-2 text-xs font-semibold tracking-wider text-travertine-50 transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* Kolona 2: Glavna navigacija */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
              {dict.footer.navHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={getRoutePath("home", locale)}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={getRoutePath("about", locale)}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={getRoutePath("services", locale)}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href={getRoutePath("references", locale)}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {dict.nav.references}
                </Link>
              </li>
              <li>
                <Link
                  href={getRoutePath("blog", locale)}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {dict.nav.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolona 3: Direktni linkovi na usluge i katalog */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
              {dict.footer.servicesHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={`${getRoutePath("services", locale)}#postavljanje-keramike`}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {locale === "sr"
                    ? "Postavljanje keramike i XXL ploča"
                    : "Ceramic & XXL Slab Tiling"}
                </Link>
              </li>
              <li>
                <Link
                  href={`${getRoutePath("services", locale)}#priprema-i-hidroizolacija`}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {locale === "sr"
                    ? "Priprema podloge i hidroizolacija"
                    : "Substrate & Waterproofing"}
                </Link>
              </li>
              <li>
                <Link
                  href={`${getRoutePath("services", locale)}#stambeni-poslovni-investicioni`}
                  className="inline-block py-1 text-travertine-200/90 transition-colors hover:text-gold-300"
                >
                  {locale === "sr"
                    ? "Poslovni i investicioni objekti (B2B)"
                    : "Commercial & B2B Developments"}
                </Link>
              </li>
              <li>
                <Link
                  href={getRoutePath("catalog", locale)}
                  className="inline-block py-1 font-medium text-gold-300 transition-colors hover:text-gold-400"
                >
                  {locale === "sr"
                    ? "Izložbeni katalog keramike →"
                    : "Ceramic Showroom Catalog →"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolona 4: Kontakt podaci (100% klikabilni, shrink-0 ikonice bez preklapanja) */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
              {dict.footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium text-travertine-50 transition-colors hover:text-gold-300"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex min-w-0 items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="min-w-0 text-travertine-200/95 transition-colors hover:text-gold-300"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span className="text-travertine-200/85">
                  {siteConfig.contact.serviceArea[locale]}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span className="text-travertine-200/85">
                  {siteConfig.contact.workingHours[locale]}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Donja traka: autorska prava + opciona APR polja + pravne stranice */}
        <div className="mt-12 flex flex-col gap-4 border-t border-travertine-50/15 pt-8 text-xs text-travertine-300/80 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © {currentYear} {siteConfig.legalName}. {dict.footer.rights}
            </p>
            {(siteConfig.legalDetails.pib || siteConfig.legalDetails.maticniBroj) && (
              <p className="text-travertine-300/70">
                {siteConfig.legalDetails.pib ? `PIB: ${siteConfig.legalDetails.pib} ` : ""}
                {siteConfig.legalDetails.maticniBroj
                  ? `• MB: ${siteConfig.legalDetails.maticniBroj}`
                  : ""}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href={getRoutePath("privacy", locale)}
              className="py-1 transition-colors hover:text-gold-300"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href={getRoutePath("terms", locale)}
              className="py-1 transition-colors hover:text-gold-300"
            >
              {dict.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
