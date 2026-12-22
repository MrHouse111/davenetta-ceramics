import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/config/siteConfig";
import type { Locale } from "@/types/content";

interface LegalViewProps {
  locale: Locale;
  type: "privacy" | "terms";
}

export function LegalView({ locale, type }: LegalViewProps) {
  const isPrivacy = type === "privacy";

  const content =
    locale === "sr"
      ? isPrivacy
        ? {
            title: "Politika privatnosti",
            updated: "Poslednje ažuriranje: maj 2026.",
            sections: [
              {
                h: "1. Rukovalac podacima",
                p: `${siteConfig.legalName} (${siteConfig.fullBrandName}), kontakt imejl: ${siteConfig.contact.email}, telefon: ${siteConfig.contact.phoneDisplay}, poštuje privatnost svih posetilaca našeg korporativnog veb-sajta.`,
              },
              {
                h: "2. Podaci koje prikupljamo putem kontakt forme",
                p: "Putem kontakt forme prikupljamo isključivo podatke koje nam sami dobrovoljno dostavite radi dobijanja ponude ili tehničkih konsultacija: ime i prezime (ili naziv firme), imejl adresu, opcioni broj telefona i opis vašeg projekta ili izabranog modela iz izložbenog kataloga.",
              },
              {
                h: "3. Svrha obrade i čuvanje podataka",
                p: "Dostavljeni podaci koriste se isključivo za komunikaciju sa vama, izradu ponude za keramičarske radove i realizaciju ugovorene saradnje. Vaše podatke nikada ne prodajemo niti ustupamo trećim licima u marketinške svrhe.",
              },
              {
                h: "4. Prava korisnika i kolačići",
                p: "Sajt koristi isključivo tehnički neophodne funkcije za pravilan prikaz stranica i zaštitu kontakt forme od neželjene pošte (spam). U svakom trenutku možete zatražiti uvid, izmenu ili brisanje vaših kontakt podataka slanjem poruke na našu imejl adresu.",
              },
            ],
          }
        : {
            title: "Uslovi korišćenja",
            updated: "Poslednje ažuriranje: maj 2026.",
            sections: [
              {
                h: "1. Opšte odredbe i priroda sajta",
                p: `Ovaj veb-sajt je zvanična korporativna prezentacija kompanije ${siteConfig.legalName} (${siteConfig.fullBrandName}). Sajt i katalog pločica su informativno-izložbenog karaktera i ne predstavljaju platformu za elektronsku trgovinu niti obavezujuću javnu ponudu za prodaju na daljinu.`,
              },
              {
                h: "2. Ponude i izvođenje keramičarskih radova",
                p: "Sve specifikacije, rokovi i cene izvođenja radova ili isporuke keramike iz kataloga definišu se pojedinačnom pisanom ponudom nakon uvida u projektnu dokumentaciju ili pregleda objekta na terenu.",
              },
              {
                h: "3. Vizuelni prikaz modela u katalogu",
                p: "Fotografije i tehnički opisi pločica u izložbenom katalogu služe za orijentacioni pregled kolekcija. Zbog razlika u kalibraciji ekrana i prirodnih varijacija tonova pri pečenju keramike, pre konačnog poručivanja preporučujemo uvid u fizički uzorak pločice.",
              },
              {
                h: "4. Autorska prava",
                p: `Sav tekstualni sadržaj, struktura sajta, logotip i fotografije izvedenih radova predstavljaju intelektualnu svojinu kompanije ${siteConfig.legalName} i ne smeju se neovlašćeno preuzimati ili koristiti bez prethodne pisane saglasnosti.`,
              },
            ],
          }
      : isPrivacy
        ? {
            title: "Privacy Policy",
            updated: "Last updated: May 2026",
            sections: [
              {
                h: "1. Data Controller",
                p: `${siteConfig.legalName} (${siteConfig.fullBrandName}), email: ${siteConfig.contact.email}, phone: ${siteConfig.contact.phoneDisplay}, is committed to protecting the privacy of visitors to our corporate website.`,
              },
              {
                h: "2. Information Collected via Contact Form",
                p: "We collect only the contact details you voluntarily submit when requesting a contracting proposal or catalog inquiry: your name or company name, email address, optional phone number, and project description.",
              },
              {
                h: "3. Purpose of Processing",
                p: "Submitted data is used strictly to respond to your inquiry, prepare technical proposals, and coordinate contracting services. We never sell or share your personal data with third-party marketers.",
              },
              {
                h: "4. Your Rights",
                p: "This website relies solely on essential technical operations and spam protection. You may request access to, correction of, or deletion of your inquiry data at any time by contacting us via email.",
              },
            ],
          }
        : {
            title: "Terms of Use",
            updated: "Last updated: May 2026",
            sections: [
              {
                h: "1. Corporate & Exhibition Scope",
                p: `This website serves as the corporate portfolio and ceramic exhibition catalog of ${siteConfig.legalName} (${siteConfig.fullBrandName}). The tile catalog is provided for informational and project-inquiry purposes and does not operate as a direct online retail checkout.`,
              },
              {
                h: "2. Contracting Proposals",
                p: "All binding scopes, timelines, and pricing for tiling works or material supply are issued individually following a site inspection or architectural Bill of Quantities review.",
              },
              {
                h: "3. Tile Visuals & Shade Calibration",
                p: "Digital tile renders and photographs serve as a visual reference. Due to screen calibration differences and natural kiln-batch variations, physical sample verification is recommended prior to final procurement.",
              },
              {
                h: "4. Intellectual Property",
                p: `All brand marks, technical texts, and project photographs are the property of ${siteConfig.legalName} and may not be reproduced without written authorization.`,
              },
            ],
          };

  return (
    <SiteShell locale={locale}>
      <section className="bg-forest-950 py-12 text-travertine-50 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{content.title}</h1>
          <p className="mt-2 text-xs tracking-wider text-gold-300 uppercase">{content.updated}</p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          {content.sections.map((sec) => (
            <article key={sec.h}>
              <h2 className="text-lg font-bold text-forest-950">{sec.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-600 sm:text-base">{sec.p}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
