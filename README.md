# DAVENETTA CERAMICS — Korporativni veb-sajt i izložbeni katalog (`davenetta.rs`)

Moderan, dvojezični (`SR / EN`) korporativni veb-sajt i izložbeni katalog keramike izgrađen na **Next.js 15 (App Router, React 19, TypeScript, Tailwind CSS v4)** steku.

## Ključne karakteristike
- **Architectural Luxury dizajn i maksimalna mobilna optimizacija:** Prilagođeno za sve ekrane od `320px` do `4K`, sa `44×44 px` dodirnim zonama, `safe-area-inset` podrškom za iPhone/Android, `MobileQuickBar` donjom trakom u zoni palca i zaštitom od iOS auto-zuma na formama.
- **Izložbeni katalog (30 modela u 5 kategorija):** Brzo filtriranje, tehničke specifikacije u nativnom `<dialog>` prozoru i direktan upit za ugradnju i materijal (bez e-commerce šuma).
- **Autentične reference i stručni SEO blog:** Lokalno optimizovanih 13 stvarnih fotografija radova u WebP formatu i 11 proširenih stručnih vodiča uz `301` preusmerenja svih starih WordPress putanja.
- **Čist sloj podataka (Faza 1 → Faza 2 CMS):** Svi podaci o firmi (`src/config/siteConfig.ts`), katalogu (`src/data/catalog.ts`), referencama (`src/data/references.ts`) i blogu (`src/data/blog.ts`) potpuno su odvojeni od UI komponenti kroz `src/lib/repositories/contentRepository.ts`.

## Lokalno pokretanje i provera
```powershell
npm install
npm run build
npm run start
```

## Besplatno postavljanje javnog linka za pregled vlasnika (Vercel)
1. Otpremite repozitorijum na GitHub (privatni ili javni repo).
2. Na [vercel.com](https://vercel.com) kliknite **Add New Project** → izaberite repozitorijum → **Deploy** (0 EUR).
3. Dobijate besplatan javni link (npr. `https://davenetta-ceramics.vercel.app`) koji možete poslati vlasnicima na pregled pre prebacivanja glavnog domena `davenetta.rs`.
