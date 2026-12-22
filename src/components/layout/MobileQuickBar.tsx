"use client";

import { siteConfig } from "@/config/siteConfig";
import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath } from "@/i18n/routes";
import type { Locale } from "@/types/content";
import { MessageSquareText, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileQuickBarProps {
  locale: Locale;
}

// Ergonomska donja traka u zoni palca za mobilne uređaje (ispod lg breakpointa).
// Poštuje iOS/Android safe-area-inset-bottom i omogućava 1-tap poziv ili prelazak na upit.
export function MobileQuickBar({ locale }: MobileQuickBarProps) {
  const dict = getDictionary(locale);
  const pathname = usePathname() || "/";
  const contactHref = getRoutePath("contact", locale);
  const isOnContactPage = pathname.replace(/\/+$/, "") === contactHref;

  return (
    <div
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-forest-900/20 bg-travertine-50/95 px-3 pt-2 shadow-[0_-4px_20px_rgba(12,29,21,0.1)] backdrop-blur-md lg:hidden"
      style={{
        paddingBottom: "max(0.6rem, env(safe-area-inset-bottom, 0px))",
        paddingLeft: "max(0.75rem, env(safe-area-inset-left, 0px))",
        paddingRight: "max(0.75rem, env(safe-area-inset-right, 0px))",
      }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2 min-[360px]:gap-2.5">
        <a
          href={siteConfig.contact.phoneHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 border border-forest-900/25 bg-white px-2 py-2 text-[11px] font-bold tracking-normal text-forest-950 uppercase transition-colors active:bg-travertine-100 min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:text-xs min-[360px]:tracking-wider"
        >
          <Phone className="h-3.5 w-3.5 shrink-0 text-gold-700 min-[360px]:h-4 min-[360px]:w-4" aria-hidden="true" />
          <span>{dict.mobileBar.callNow}</span>
        </a>

        <Link
          href={isOnContactPage ? "#kontakt-forma" : contactHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 bg-forest-900 px-2 py-2 text-[11px] font-bold tracking-normal text-travertine-50 uppercase transition-colors active:bg-forest-800 min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:text-xs min-[360px]:tracking-wider"
        >
          <MessageSquareText className="h-3.5 w-3.5 shrink-0 text-gold-400 min-[360px]:h-4 min-[360px]:w-4" aria-hidden="true" />
          <span>{dict.mobileBar.sendInquiry}</span>
        </Link>
      </div>
    </div>
  );
}
