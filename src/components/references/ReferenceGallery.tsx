"use client";

import { getDictionary } from "@/i18n/dictionaries";
import type { Locale, ReferenceGroup, ReferenceProject } from "@/types/content";
import { MapPin, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

interface ReferenceGalleryProps {
  locale: Locale;
  projects: ReferenceProject[];
}

export function ReferenceGallery({ locale, projects }: ReferenceGalleryProps) {
  const dict = getDictionary(locale);
  const [filter, setFilter] = useState<"all" | ReferenceGroup>("all");
  const [activeProject, setActiveProject] = useState<ReferenceProject | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  const visibleProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.group === filter);
  }, [filter, projects]);

  useEffect(() => {
    const dialog = lightboxRef.current;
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

  const openLightbox = (project: ReferenceProject) => {
    setActiveProject(project);
    const dialog = lightboxRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = lightboxRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  return (
    <div>
      {/* Mobilno prilagođena traka filtera referenci */}
      <div
        role="tablist"
        aria-label={locale === "sr" ? "Filter referenci" : "Project filter"}
        className="no-scrollbar -mx-4 flex snap-x snap-proximity items-center gap-2 overflow-x-auto border-b border-travertine-200 px-4 pb-4 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={filter === "all"}
          onClick={() => setFilter("all")}
          className={`inline-flex min-h-[44px] shrink-0 snap-start items-center border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
            filter === "all"
              ? "border-forest-900 bg-forest-900 text-travertine-50"
              : "border-travertine-300 bg-white text-ink-800 hover:border-forest-800"
          }`}
        >
          {dict.referencesPage.filterAll}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === "pre-i-posle"}
          onClick={() => setFilter("pre-i-posle")}
          className={`inline-flex min-h-[44px] shrink-0 snap-start items-center border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
            filter === "pre-i-posle"
              ? "border-forest-900 bg-forest-900 text-travertine-50"
              : "border-travertine-300 bg-white text-ink-800 hover:border-forest-800"
          }`}
        >
          {dict.referencesPage.filterBeforeAfter}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === "gotovi-radovi"}
          onClick={() => setFilter("gotovi-radovi")}
          className={`inline-flex min-h-[44px] shrink-0 snap-start items-center border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
            filter === "gotovi-radovi"
              ? "border-forest-900 bg-forest-900 text-travertine-50"
              : "border-travertine-300 bg-white text-ink-800 hover:border-forest-800"
          }`}
        >
          {dict.referencesPage.filterCompleted}
        </button>
      </div>

      {/* Mreža realizovanih projekata */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col border border-travertine-200 bg-white transition-shadow hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => openLightbox(project)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-travertine-100 text-left"
              aria-label={`${dict.referencesPage.zoomHint}: ${project.title[locale]}`}
            >
              <Image
                src={project.image}
                alt={project.title[locale]}
                width={project.width}
                height={project.height}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-forest-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                {project.categoryLabel[locale]}
              </span>
              <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center bg-travertine-50/95 text-forest-950 shadow-sm">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
                  <MapPin className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
                  <span>{project.location[locale]}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-forest-950">
                  {project.title[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {project.description[locale]}
                </p>
              </div>

              <div className="mt-4 border-t border-travertine-200/80 pt-3 text-xs">
                <span className="font-semibold text-forest-900">
                  {dict.referencesPage.scopeLabel}{" "}
                </span>
                <span className="text-ink-600">{project.scope[locale]}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Nativni <dialog> Lightbox za uvećani pregled fotografije rada */}
      <dialog
        ref={lightboxRef}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setActiveProject(null)}
        aria-labelledby="ref-lightbox-title"
        className="arch-dialog m-auto max-h-[92dvh] w-[min(95dvw,64rem)] overflow-y-auto border border-gold-500/30 bg-forest-950 p-0 text-travertine-50 shadow-2xl"
      >
        {activeProject && (
          <div>
            <div className="flex items-center justify-between border-b border-travertine-50/15 px-4 py-3 sm:px-6">
              <div className="min-w-0 pr-3">
                <span className="block text-[11px] font-semibold tracking-[0.18em] text-gold-400 uppercase">
                  {activeProject.categoryLabel[locale]} • {activeProject.location[locale]}
                </span>
                <h2
                  id="ref-lightbox-title"
                  className="truncate text-base font-bold text-travertine-50 sm:text-lg"
                >
                  {activeProject.title[locale]}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={dict.catalogPage.closeModal}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-travertine-50/20 text-travertine-50 hover:border-gold-400"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-black/40 p-2 sm:p-4">
              <Image
                src={activeProject.image}
                alt={activeProject.title[locale]}
                width={activeProject.width}
                height={activeProject.height}
                className="mx-auto max-h-[66dvh] w-auto object-contain"
              />
            </div>

            <div className="space-y-1.5 px-4 py-4 text-sm sm:px-6">
              <p className="text-travertine-100">{activeProject.description[locale]}</p>
              <p className="text-xs text-gold-300">
                <strong>{dict.referencesPage.scopeLabel}</strong> {activeProject.scope[locale]}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
