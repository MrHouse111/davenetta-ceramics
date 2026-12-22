import { z } from "zod";

// Podržani jezici na sajtu: srpski (latinica, podrazumevani) i engleski
export type Locale = "sr" | "en";

export interface LocalizedText {
  sr: string;
  en: string;
}

// Kategorije izložbenog kataloga keramike
export type TileCategorySlug =
  | "zidne-plocice"
  | "podne-plocice"
  | "plocice-za-kupatilo"
  | "plocice-za-kuhinju"
  | "spoljasnje-plocice";

export interface TileCategory {
  slug: TileCategorySlug;
  name: LocalizedText;
  description: LocalizedText;
}

// Model pločice u izložbenom katalogu (spreman za Fazu 2 Admin CMS)
export interface TileProduct {
  id: string;
  sku: string;
  slug: string;
  category: TileCategorySlug;
  name: LocalizedText;
  dimensions: string;
  finish: LocalizedText;
  slipResistance: string;
  frostResistant: boolean;
  thicknessMm: number;
  look: LocalizedText;
  application: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  image: string;
  featured?: boolean;
}

// Projekat u galeriji referenci („Pre i posle” i „Gotovi radovi”)
export type ReferenceGroup = "pre-i-posle" | "gotovi-radovi";

export interface ReferenceProject {
  id: string;
  group: ReferenceGroup;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  location: LocalizedText;
  scope: LocalizedText;
  description: LocalizedText;
  image: string;
  width: number;
  height: number;
  featured?: boolean;
}

// Sekcija unutar stručnog blog članka
export interface BlogSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
}

// Stručni SEO blog članak (čuva svih 11 originalnih URL slug-ova sa starog sajta)
export interface BlogPost {
  slug: string;
  publishedAt: string;
  readingMinutes: number;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  heroImage: string;
  intro: LocalizedText;
  sections: BlogSection[];
  keyTakeaway: LocalizedText;
}

// Izvođačka usluga kompanije
export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  image: string;
}

// Zod šema za serversku i klijentsku validaciju kontakt forme
export const contactSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Ime i prezime mora sadržati najmanje 2 karaktera.")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Unesite ispravnu imejl adresu."),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(2, "Unesite vrstu radova ili naziv modela iz kataloga.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(10, "Poruka mora sadržati najmanje 10 karaktera.")
    .max(3000),
  locale: z.enum(["sr", "en"]).default("sr"),
  // Anti-spam polja (honeypot i vreme otvaranja forme)
  websiteTrap: z.string().optional().default(""),
  formStartedAt: z.number().optional(),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
