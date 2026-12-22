"use client";

import { getDictionary } from "@/i18n/dictionaries";
import { getRoutePath } from "@/i18n/routes";
import type { Locale, TileCategory, TileCategorySlug, TileProduct } from "@/types/content";
import { ArrowUpRight, Check, Layers, Maximize2, ShieldCheck, Snowflake, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

interface CatalogBrowserProps {
  locale: Locale;
  categories: TileCategory[];
  products: TileProduct[];
  initialCategory?: TileCategorySlug;
}

export function CatalogBrowser({
  locale,
  categories,
  products,
  initialCategory,
}: CatalogBrowserProps) {
  const dict = getDictionary(locale);
  const [activeCategory, setActiveCategory] = useState<TileCategorySlug | "all">(
    initialCategory || "all"
  );
  const [selectedProduct, setSelectedProduct] = useState<TileProduct | null>(null);
  const detailDialogRef = useRef<HTMLDialogElement>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory, products]);

  // Safari fallback za zatvaranje dijaloga klikom na zatamnjenu pozadinu
  useEffect(() => {
    const dialog = detailDialogRef.current;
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

  const openProductModal = (product: TileProduct) => {
    setSelectedProduct(product);
    const dialog = detailDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeProductModal = () => {
    const dialog = detailDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const getCategoryName = (slug: TileCategorySlug) => {
    const cat = categories.find((c) => c.slug === slug);
    return cat ? cat.name[locale] : slug;
  };

  const contactBase = getRoutePath("contact", locale);

  return (
    <div className="catalog-container">
      {/* Horizontalno klizeća traka filtera prilagođena mobilnom palcu (scroll-snap) */}
      <div className="border-b border-travertine-200 pb-4">
        <div
          role="tablist"
          aria-label={locale === "sr" ? "Kategorije pločica" : "Tile categories"}
          className="no-scrollbar -mx-4 flex snap-x snap-proximity items-center gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
              activeCategory === "all"
                ? "border-forest-900 bg-forest-900 text-travertine-50"
                : "border-travertine-300 bg-white text-ink-800 hover:border-forest-800"
            }`}
          >
            <span>{dict.catalogPage.allCategories}</span>
            <span className="text-[11px] opacity-75">({products.length})</span>
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            const isSelected = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.slug)}
                className={`inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  isSelected
                    ? "border-forest-900 bg-forest-900 text-travertine-50"
                    : "border-travertine-300 bg-white text-ink-800 hover:border-forest-800"
                }`}
              >
                <span>{cat.name[locale]}</span>
                <span className="text-[11px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Opis aktivne kategorije i broj prikazanih modela */}
        <div className="mt-4 flex flex-col gap-1 text-xs text-ink-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {activeCategory === "all"
              ? dict.catalogPage.intro
              : categories.find((c) => c.slug === activeCategory)?.description[locale]}
          </p>
          <p className="shrink-0 font-semibold text-forest-900">
            {dict.catalogPage.showingCount} {filteredProducts.length}
          </p>
        </div>
      </div>

      {/* Mreža izložbenog kataloga */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => {
          const inquiryHref = `${contactBase}?model=${encodeURIComponent(
            `${product.name[locale]} (${product.sku})`
          )}`;

          return (
            <article
              key={product.id}
              className="group flex flex-col border border-travertine-200 bg-white transition-shadow hover:shadow-md"
            >
              {/* Kvadratni prikaz teksture pločice sa fiksnim aspect-ratio (CLS = 0) */}
              <button
                type="button"
                onClick={() => openProductModal(product)}
                className="relative aspect-square w-full overflow-hidden bg-travertine-100 text-left"
                aria-label={`${dict.catalogPage.detailsBtn}: ${product.name[locale]}`}
              >
                <Image
                  src={product.image}
                  alt={product.name[locale]}
                  width={600}
                  height={600}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-forest-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                  {product.dimensions}
                </span>
                <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-travertine-50/95 text-forest-950 shadow-sm">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              {/* Podaci o modelu */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wider text-gold-700 uppercase">
                    <span>{getCategoryName(product.category)}</span>
                    <span className="text-ink-500">{product.sku}</span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold text-forest-950">
                    {product.name[locale]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {product.shortDescription[locale]}
                  </p>

                  {/* Kratke tehničke oznake */}
                  <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-travertine-200/80 pt-3 text-xs">
                    <div>
                      <dt className="text-ink-500">{dict.catalogPage.finish}</dt>
                      <dd className="font-semibold text-ink-950">{product.finish[locale]}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-500">{dict.catalogPage.slip}</dt>
                      <dd className="font-semibold text-ink-950">
                        {product.slipResistance} • {product.thicknessMm} mm
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Akcije na kartici (44px+ dodirna visina za mobilne ekrane) */}
                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => openProductModal(product)}
                    className="inline-flex min-h-[44px] items-center justify-center border border-travertine-300 bg-travertine-50 px-3 py-2 text-xs font-semibold tracking-wider text-forest-950 uppercase transition-colors hover:border-forest-900"
                  >
                    {dict.catalogPage.detailsBtn}
                  </button>
                  <Link
                    href={inquiryHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1 bg-forest-900 px-3 py-2 text-xs font-semibold tracking-wider text-travertine-50 uppercase transition-colors hover:bg-forest-800"
                  >
                    <span>{locale === "sr" ? "Upit" : "Inquire"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Nativni <dialog> za detaljan tehnički pregled modela pločice */}
      <dialog
        ref={detailDialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setSelectedProduct(null)}
        aria-labelledby="catalog-modal-title"
        className="arch-dialog m-auto max-h-[92dvh] w-[min(94dvw,54rem)] overflow-y-auto border border-forest-900/20 bg-travertine-50 p-0 text-ink-950 shadow-2xl"
      >
        {selectedProduct && (
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="relative aspect-square min-h-[260px] bg-travertine-200 md:col-span-6 md:aspect-auto md:min-h-full">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name[locale]}
                fill
                sizes="(max-width: 768px) 95vw, 450px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold tracking-[0.18em] text-gold-700 uppercase">
                      {getCategoryName(selectedProduct.category)} • {selectedProduct.sku}
                    </span>
                    <h2
                      id="catalog-modal-title"
                      className="mt-1 text-2xl font-bold text-forest-950"
                    >
                      {selectedProduct.name[locale]}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={closeProductModal}
                    aria-label={dict.catalogPage.closeModal}
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-travertine-300 bg-white text-ink-800 hover:border-forest-900"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-600">
                  {selectedProduct.description[locale]}
                </p>

                {/* Tabela tehničkih specifikacija */}
                <dl className="mt-6 divide-y divide-travertine-200 border-y border-travertine-200 text-sm">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="flex items-center gap-2 text-ink-600">
                      <Layers className="h-4 w-4 text-gold-700" aria-hidden="true" />
                      <span>{dict.catalogPage.dimensions}</span>
                    </dt>
                    <dd className="font-semibold text-forest-950">{selectedProduct.dimensions}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="flex items-center gap-2 text-ink-600">
                      <Check className="h-4 w-4 text-gold-700" aria-hidden="true" />
                      <span>{dict.catalogPage.finish}</span>
                    </dt>
                    <dd className="font-semibold text-forest-950">
                      {selectedProduct.finish[locale]}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="flex items-center gap-2 text-ink-600">
                      <ShieldCheck className="h-4 w-4 text-gold-700" aria-hidden="true" />
                      <span>{dict.catalogPage.slip}</span>
                    </dt>
                    <dd className="font-semibold text-forest-950">
                      {selectedProduct.slipResistance} ({selectedProduct.thicknessMm} mm)
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="flex items-center gap-2 text-ink-600">
                      <Snowflake className="h-4 w-4 text-gold-700" aria-hidden="true" />
                      <span>{dict.catalogPage.frost}</span>
                    </dt>
                    <dd className="font-semibold text-forest-950">
                      {selectedProduct.frostResistant
                        ? dict.catalogPage.yes
                        : dict.catalogPage.no}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-ink-500 uppercase">
                      {dict.catalogPage.application}
                    </dt>
                    <dd className="mt-0.5 font-medium text-forest-950">
                      {selectedProduct.application[locale]}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                <Link
                  href={`${contactBase}?model=${encodeURIComponent(
                    `${selectedProduct.name[locale]} (${selectedProduct.sku})`
                  )}`}
                  onClick={closeProductModal}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-forest-900 px-5 py-3 text-xs font-bold tracking-[0.12em] text-travertine-50 uppercase transition-colors hover:bg-forest-800"
                >
                  <span>{dict.catalogPage.inquireModelBtn}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
