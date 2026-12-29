# Davenetta Ceramics - Dvojezična B2B Veb Platforma i Izložbeni Katalog

Produkciona dvojezična (`SR / EN`) korporativna veb aplikacija i digitalni izložbeni katalog arhitektonske keramike, izgrađena na **Next.js 15 (App Router, React 19, TypeScript, Tailwind CSS v4)** arhitekturi.

## Arhitektura i Tehničke Karakteristike
- **Mobilna i vizuelna optimizacija:** Prilagođen prikaz od `320px` do `4K` rezolucija, sa `44x44 px` dodirnim zonama, `safe-area-inset` prilagođavanjem za savremene mobilne ekrane i lokalno optimizovanim WebP sredstvima.
- **Katalog sa brzim filtriranjem (30 modela u 5 kategorija):** Trenutna klijentska pretraga, pregled tehničkih specifikacija u nativnom HTML `<dialog>` elementu i direktan B2B upit za ugradnju i materijal.
- **SEO migracija i očuvanje indeksacije:** Stručna baza tekstova uz mapirana `301` preusmerenja nasleđenih URL putanja.
- **Odvojen sloj podataka (Repository obrazac):** Konfiguracija (`src/config/siteConfig.ts`), katalog (`src/data/catalog.ts`), reference (`src/data/references.ts`) i članci (`src/data/blog.ts`) izolovani su od UI komponenti kroz `src/lib/repositories/contentRepository.ts`.

## Lokalno Pokretanje
```bash
npm install
npm run build
npm run start
```

## Autor
**Dušan Balešević** (GitHub handle: `Mark House` / `@MrHouse111`)
- Portfolio: https://dusan-balesevic.vercel.app
