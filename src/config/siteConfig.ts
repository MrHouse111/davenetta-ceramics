// Centralna konfiguracija brenda i kompanije DAVENETTA CERAMICS
// Sve kontakt informacije, društvene mreže i pravni podaci menjaju se isključivo ovde.

export const siteConfig = {
  brandName: "DAVENETTA",
  brandSubtitle: "CERAMICS",
  fullBrandName: "DAVENETTA CERAMICS",
  legalName: "Davenetta DOO",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://davenetta.rs",
  foundedYear: 2024,
  contact: {
    phoneDisplay: "+381 64 205 76 46",
    phoneHref: "tel:+381642057646",
    phoneRaw: "+381642057646",
    email: "davenettadoo@gmail.com",
    emailHref: "mailto:davenettadoo@gmail.com",
    location: {
      sr: "Beograd, Srbija",
      en: "Belgrade, Serbia",
    },
    serviceArea: {
      sr: "Beograd i cela Srbija",
      en: "Belgrade & Across Serbia",
    },
    workingHours: {
      sr: "Pon – Sub: 08:00 – 18:00",
      en: "Mon – Sat: 08:00 – 18:00",
    },
    // Ugrađena mapa Beograda sa ispravnim parametrom jezika po izabranoj lokalizaciji
    mapEmbedUrl: {
      sr: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d181139.35491581753!2d20.28251461593152!3d44.81540328885838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7aa3d7b53fbd%3A0x1db8645cf2177ee4!2z0JHQtdC-0LPRgNCw0LQ!5e0!3m2!1ssr!2srs!4v1710000000000!5m2!1ssr!2srs",
      en: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d181139.35491581753!2d20.28251461593152!3d44.81540328885838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7aa3d7b53fbd%3A0x1db8645cf2177ee4!2sBelgrade!5e0!3m2!1sen!2srs!4v1710000000000!5m2!1sen!2srs",
    },
  },
  // Opciona pravna polja spremna za trenutni prikaz čim vlasnici dostave podatke
  legalDetails: {
    pib: "",
    maticniBroj: "",
    registeredAddress: "",
  },
  socials: {
    instagram: "https://www.instagram.com/davenetta.ceramics/",
    instagramHandle: "@davenetta.ceramics",
    tiktok: "https://www.tiktok.com/@davenettaceramics",
    tiktokHandle: "@davenettaceramics",
  },
} as const;

export type SiteConfig = typeof siteConfig;
