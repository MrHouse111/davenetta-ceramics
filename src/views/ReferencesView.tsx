import { SiteShell } from "@/components/layout/SiteShell";
import { ReferenceGallery } from "@/components/references/ReferenceGallery";
import { getDictionary } from "@/i18n/dictionaries";
import { getReferenceProjects } from "@/lib/repositories/contentRepository";
import type { Locale } from "@/types/content";

interface ReferencesViewProps {
  locale: Locale;
}

export async function ReferencesView({ locale }: ReferencesViewProps) {
  const dict = getDictionary(locale);
  const projects = await getReferenceProjects();

  return (
    <SiteShell locale={locale}>
      <section className="bg-forest-950 py-14 text-travertine-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
            {dict.referencesPage.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-tight font-semibold">
            {dict.referencesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-travertine-100/90">
            {dict.referencesPage.intro}
          </p>
        </div>
      </section>

      <section className="bg-travertine-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ReferenceGallery locale={locale} projects={projects} />
        </div>
      </section>
    </SiteShell>
  );
}
