"use client";

import { siteConfig } from "@/config/siteConfig";
import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath, translatePathname, type RouteKey } from "@/i18n/routes";
import type { Locale } from "@/types/content";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

interface HeaderProps {
  locale: Locale;
}

const NAV_KEYS: { key: RouteKey; labelKey: keyof ReturnType<typeof getDictionary>["nav"] }[] = [
  { key: "home", labelKey: "home" },
  { key: "about", labelKey: "about" },
  { key: "services", labelKey: "services" },
  { key: "catalog", labelKey: "catalog" },
  { key: "references", labelKey: "references" },
  { key: "blog", labelKey: "blog" },
  { key: "contact", labelKey: "contact" },
];

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname() || (locale === "sr" ? "/" : "/en");
  const dict = getDictionary(locale);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);

  // Safari fallback za light-dismiss na nativnom <dialog> elementu
  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, []);

  const openMobileMenu = () => {
    const dialog = mobileDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeMobileMenu = () => {
    const dialog = mobileDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const isCurrentRoute = (targetHref: string) => {
    const cleanCurrent = pathname.replace(/\/+$/, "") || "/";
    const cleanTarget = targetHref.replace(/\/+$/, "") || "/";
    if (cleanTarget === "/" || cleanTarget === "/en") {
      return cleanCurrent === cleanTarget;
    }
    return cleanCurrent === cleanTarget || cleanCurrent.startsWith(`${cleanTarget}/`);
  };

  const srUrl = translatePathname(pathname, "sr");
  const enUrl = translatePathname(pathname, "en");

  return (
    <header
      className="sticky top-0 z-40 border-b border-travertine-200/90 bg-travertine-50/95 backdrop-blur-md"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 min-[360px]:gap-3 min-[360px]:px-4 sm:px-6 lg:px-8">
        {/* Zvanični vektorski logotip + tipografija brenda */}
        <Link
          href={getRoutePath("home", locale)}
          className="group flex min-w-0 items-center gap-2 py-1 min-[360px]:gap-3"
        >
          <Image
            src="/brand/davenetta-logo.svg"
            alt={siteConfig.fullBrandName}
            width={44}
            height={44}
            priority
            className="h-9 w-9 shrink-0 border border-forest-900/15 shadow-xs min-[360px]:h-10 min-[360px]:w-10 sm:h-11 sm:w-11"
          />
          <div className="min-w-0 leading-tight">
            <span className="block text-xs font-bold tracking-[0.08em] text-forest-950 min-[360px]:text-sm min-[360px]:tracking-[0.16em] sm:text-base">
              {siteConfig.brandName}
            </span>
            <span className="block text-[9px] font-semibold tracking-[0.18em] text-gold-700 min-[360px]:text-[10px] min-[360px]:tracking-[0.26em] sm:text-[11px]">
              {siteConfig.brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop primarna navigacija */}
        <nav
          aria-label={locale === "sr" ? "Glavna navigacija" : "Primary navigation"}
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {NAV_KEYS.map((item) => {
            const href = getRoutePath(item.key, locale);
            const active = isCurrentRoute(href);
            return (
              <Link
                key={item.key}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex items-center px-2.5 py-2 text-sm transition-colors xl:px-3 ${
                  active
                    ? "font-semibold text-forest-950 after:absolute after:inset-x-2.5 after:bottom-1 after:h-[2px] after:bg-gold-700"
                    : "font-medium text-ink-600 hover:text-forest-900"
                }`}
              >
                {dict.nav[item.labelKey]}
              </Link>
            );
          })}
        </nav>

        {/* Desna grupa akcija: SR | EN prekidač + Desktop CTA + Mobilno meni dugme */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Jezički prekidač SR | EN */}
          <div
            role="group"
            aria-label={dict.nav.langLabel}
            className="inline-flex items-center border border-travertine-300 bg-travertine-100/80 p-0.5 text-xs font-semibold"
          >
            <Link
              href={srUrl}
              hrefLang="sr"
              aria-current={locale === "sr" ? "true" : undefined}
              className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center px-2 transition-colors lg:min-h-[30px] lg:min-w-[32px] ${
                locale === "sr"
                  ? "bg-forest-900 text-travertine-50"
                  : "text-ink-600 hover:text-forest-900"
              }`}
            >
              SR
            </Link>
            <Link
              href={enUrl}
              hrefLang="en"
              aria-current={locale === "en" ? "true" : undefined}
              className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center px-2 transition-colors lg:min-h-[30px] lg:min-w-[32px] ${
                locale === "en"
                  ? "bg-forest-900 text-travertine-50"
                  : "text-ink-600 hover:text-forest-900"
              }`}
            >
              EN
            </Link>
          </div>

          {/* Desktop CTA dugme */}
          <Link
            href={getRoutePath("contact", locale)}
            className="hidden items-center gap-1.5 bg-forest-900 px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-travertine-50 uppercase transition-colors hover:bg-forest-800 lg:inline-flex"
          >
            <span>{dict.nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
          </Link>

          {/* Mobilno dugme menija (44x44+ dodirna zona u brend paleti) */}
          <button
            type="button"
            onClick={openMobileMenu}
            aria-haspopup="dialog"
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-forest-900/20 bg-forest-900 px-3 text-xs font-semibold tracking-wider text-travertine-50 uppercase transition-colors active:bg-forest-800 lg:hidden"
          >
            <Menu className="h-4 w-4 text-gold-400" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">{dict.nav.menuOpen}</span>
            <span className="sr-only sm:hidden">{dict.nav.menuOpen}</span>
          </button>
        </div>
      </div>

      {/* Nativni Top-Layer Mobilni Meni (<dialog closedby="any">) */}
      <dialog
        ref={mobileDialogRef}
        id="mobile-nav-drawer"
        {...({ closedby: "any" } as Record<string, string>)}
        aria-label={locale === "sr" ? "Mobilni navigacioni meni" : "Mobile navigation menu"}
        className="arch-dialog fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[min(88dvw,24rem)] max-w-full border-l border-gold-500/30 bg-forest-950 p-0 text-travertine-50 shadow-2xl"
      >
        <div
          className="flex h-full flex-col justify-between overflow-y-auto px-5 py-5"
          style={{
            paddingTop: "max(1.25rem, env(safe-area-inset-top, 0px))",
            paddingBottom: "max(1.5rem, env(safe-area-inset-bottom, 0px))",
          }}
        >
          <div>
            {/* Zaglavlje mobilnog menija */}
            <div className="flex items-center justify-between border-b border-travertine-50/15 pb-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/brand/davenetta-logo.svg"
                  alt={siteConfig.fullBrandName}
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 border border-gold-500/30"
                />
                <span className="text-xs font-bold tracking-[0.2em] text-gold-400">
                  {siteConfig.fullBrandName}
                </span>
              </div>
              <button
                type="button"
                onClick={closeMobileMenu}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-travertine-50/20 text-travertine-50 transition-colors active:bg-forest-800"
                aria-label={dict.nav.menuClose}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lista stranica sa velikim dodirnim zonama (48px+) za palac */}
            <nav
              aria-label={locale === "sr" ? "Mobilna navigacija" : "Mobile navigation"}
              className="mt-4 flex flex-col divide-y divide-travertine-50/10"
            >
              {NAV_KEYS.map((item) => {
                const href = getRoutePath(item.key, locale);
                const active = isCurrentRoute(href);
                return (
                  <Link
                    key={item.key}
                    href={href}
                    onClick={closeMobileMenu}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[50px] items-center justify-between px-2 py-3 text-base transition-colors ${
                      active
                        ? "border-l-2 border-gold-400 pl-3 font-semibold text-gold-300"
                        : "font-medium text-travertine-100 hover:text-gold-300"
                    }`}
                  >
                    <span>{dict.nav[item.labelKey]}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Donji brzi kontakti u mobilnom meniju */}
          <div className="mt-6 space-y-3 border-t border-travertine-50/15 pt-5">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-gold-500/40 bg-forest-900 px-4 py-3 text-sm font-semibold text-travertine-50"
            >
              <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <Link
              href={getRoutePath("contact", locale)}
              onClick={closeMobileMenu}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-gold-500 px-4 py-3 text-sm font-bold tracking-wider text-forest-950 uppercase"
            >
              <span>{dict.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
