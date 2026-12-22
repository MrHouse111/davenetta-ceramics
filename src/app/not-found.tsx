import { SiteShell } from "@/components/layout/SiteShell";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <SiteShell locale="sr">
      <section className="flex min-h-[65svh] items-center bg-travertine-50 py-16">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <span className="font-serif text-6xl font-bold text-gold-700 sm:text-7xl">404</span>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Tražena stranica nije pronađena
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-600">
            Stranica kojoj ste pokušali da pristupite je premeštena ili više ne postoji. Nastavite
            pregled putem početne stranice ili našeg izložbenog kataloga keramike.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-forest-900 px-6 py-3 text-xs font-bold tracking-wider text-travertine-50 uppercase hover:bg-forest-800"
            >
              <ArrowLeft className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>Nazad na početnu</span>
            </Link>
            <Link
              href="/katalog"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-forest-900 bg-white px-6 py-3 text-xs font-bold tracking-wider text-forest-950 uppercase hover:bg-travertine-100"
            >
              <span>Katalog pločica</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
