import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileQuickBar } from "@/components/layout/MobileQuickBar";
import { siteConfig } from "@/config/siteConfig";
import type { Locale } from "@/types/content";
import type { ReactNode } from "react";

interface SiteShellProps {
  locale: Locale;
  children: ReactNode;
}

export function SiteShell({ locale, children }: SiteShellProps) {
  // Strukturirani JSON-LD podaci za Google pretragu (građevinski i keramičarski izvođač)
  const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.fullBrandName,
    legalName: siteConfig.legalName,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/brand/davenetta-icon-512.png`,
    image: `${siteConfig.domain}/images/editorial/hero-architecture.webp`,
    telephone: siteConfig.contact.phoneRaw,
    email: siteConfig.contact.email,
    areaServed: [
      { "@type": "City", name: "Beograd" },
      { "@type": "Country", name: "Srbija" },
    ],
    sameAs: [siteConfig.socials.instagram, siteConfig.socials.tiktok],
  };

  return (
    <div className="flex min-h-dvh flex-col bg-travertine-50 text-ink-950">
      <a
        href="#glavni-sadrzaj"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-forest-950 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-gold-300"
      >
        {locale === "sr" ? "Preskoči na glavni sadržaj" : "Skip to main content"}
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />

      <Header locale={locale} />

      <main id="glavni-sadrzaj" className="flex-1">
        {children}
      </main>

      <Footer locale={locale} />
      <MobileQuickBar locale={locale} />
    </div>
  );
}
