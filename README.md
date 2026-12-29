# Davenetta Ceramics - Bilingual B2B Web Platform & Architectural Catalog

Production bilingual (`SR / EN`) corporate web platform and architectural ceramics catalog engineered on **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

Designed for architectural studios, construction contractors, and commercial buyers requiring fast specification lookup, zero-friction material inquiries, and strict mobile ergonomics across viewports from `320px` to `4K`.

---

## 1. Engineering Highlights & Design Decisions

### Decoupled Repository Data Architecture
Rather than hardcoding catalog items or company metadata inside React view components, all domain entities are isolated behind a typed repository boundary (`src/lib/repositories/contentRepository.ts`):

- **Configuration & Contact Metadata:** `src/config/siteConfig.ts`
- **Architectural Product Catalog (30 models across 5 surface categories):** `src/data/catalog.ts`
- **Verified Project References (WebP asset pipeline):** `src/data/references.ts`
- **Technical & Installation Guides (11 structured articles):** `src/data/blog.ts`

This separation allows the frontend to compile as an ultra-fast statically generated edge deployment today while supporting drop-in replacement with a headless CMS or PostgreSQL backend without rewriting UI components.

### Zero-Library Native `<dialog>` Specification Modals
Instead of importing heavy third-party modal dependencies that inflate First Load JS and introduce focus-trap bugs, product specification sheets use the browser-native HTML `<dialog>` element (`showModal()`), providing built-in top-layer rendering, `Escape` light-dismiss handling, accessible backdrop styling, and zero layout shift (`CLS = 0`).

### Mobile Field Ergonomics & Core Web Vitals
- **Thumb-Zone Quick Action Bar (`MobileQuickBar`):** Persistent bottom action bar respecting iOS/Android `env(safe-area-inset-bottom)` geometry for 1-tap technical inquiries on construction sites.
- **Touch & Form Standards:** Minimum `44 x 44 px` interactive hit targets across filters and navigation controls, paired with `>= 16px` form input typography to prevent involuntary iOS Safari viewport auto-zoom.
- **Legacy SEO Preservation:** Explicit `301` permanent redirect mapping covering legacy WordPress URL slugs so existing search engine equity and external backlinks resolve cleanly without `404` drops.

---

## 2. Architecture & Data Flow

```text
+-----------------------------------------------------------------------+
|                     NEXT.JS 15 APP ROUTER (React 19)                  |
|                                                                       |
|  +-------------------+  +--------------------+  +------------------+  |
|  | Bilingual Pages   |  | Interactive Filter |  | Native <dialog>  |  |
|  | & SEO Metadata    |  | & Catalog Grid     |  | Spec Inspector   |  |
|  +---------+---------+  +---------+----------+  +--------+---------+  |
|            |                      |                      |            |
|            +----------------------+----------------------+            |
|                                   |                                   |
|                                   v                                   |
|            +---------------------------------------------+            |
|            |   TYPED REPOSITORY ABSTRACTION LAYER        |            |
|            |   src/lib/repositories/contentRepository.ts |            |
|            +----------------------+----------------------+            |
|                                   |                                   |
|        +-----------------+--------+--------+-----------------+        |
|        v                 v                 v                 v        |
|  siteConfig.ts      catalog.ts       references.ts        blog.ts     |
+-----------------------------------------------------------------------+
```

---

## 3. Project Structure

```text
davenetta-ceramics/
|-- README.md                                 # Technical architecture & setup guide
|-- next.config.ts                            # Next.js 15 config & legacy 301 redirect rules
|-- tsconfig.json                             # Strict TypeScript compiler configuration
|-- postcss.config.mjs                        # Tailwind CSS v4 PostCSS pipeline
|-- package.json                              # Project scripts & dependencies
|-- .env.example                              # Optional environment variable template
|-- public/                                   # Optimized local WebP project imagery & icons
`-- src/
    |-- app/                                  # Next.js 15 App Router routes, layouts & metadata
    |-- components/                           # Reusable UI surfaces, catalog filters & MobileQuickBar
    |-- config/
    |   `-- siteConfig.ts                     # Brand constants, locales & B2B contact endpoints
    |-- data/
    |   |-- catalog.ts                        # 30 typed ceramic models across 5 categories
    |   |-- references.ts                     # Completed architectural project case studies
    |   `-- blog.ts                           # Technical installation & material guides
    `-- lib/
        `-- repositories/
            `-- contentRepository.ts          # Typed data-access interface decoupling UI from storage
```

---

## 4. Local Development & Production Verification

### Prerequisites

- **Node.js** `>= 20.x`
- `npm` `>= 10.x`

### Install & Verify Build

```bash
git clone https://github.com/MrHouse111/davenetta-ceramics.git
cd davenetta-ceramics
npm install

# Run full TypeScript check and Next.js 15 production build
npm run build
```

### Start Production Server Locally

```bash
npm run start
```

---

## Author

**Dusan Balesevic**  
AI & Security Systems Engineer (Developer & Security Handle: `Mark House` / `@MrHouse111`)  
- Portfolio: [https://dusan-balesevic.vercel.app](https://dusan-balesevic.vercel.app)  
- Contact: [dusanbalesevic7@gmail.com](mailto:dusanbalesevic7@gmail.com)
