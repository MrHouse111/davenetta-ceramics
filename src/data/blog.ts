import type { BlogPost } from "@/types/content";

// Svih 11 SEO blog članaka sa očuvanim URL slug-ovima sa starog sajta davenetta.rs,
// nadograđenih u detaljne stručne vodiče sa inženjerskim savetima na srpskom i engleskom jeziku.

export const blogPosts: BlogPost[] = [
  {
    slug: "kako-odabrati-plocice-za-kupatilo",
    publishedAt: "2026-05-31",
    readingMinutes: 5,
    category: { sr: "Saveti za kupatilo", en: "Bathroom Guides" },
    title: {
      sr: "Kako odabrati prave pločice za kupatilo: format, protivkliznost i održavanje",
      en: "How to Choose the Right Bathroom Tiles: Format, Slip Rating & Maintenance",
    },
    excerpt: {
      sr: "Stručni vodič za odabir zidne i podne keramike u kupatilu — zašto velike ploče vizuelno šire prostor i na koje tehničke oznake morate obratiti pažnju.",
      en: "An engineering guide to selecting wall and floor bathroom ceramics — why large slabs expand compact rooms and which technical ratings truly matter.",
    },
    heroImage: "/images/editorial/hero-architecture.webp",
    intro: {
      sr: "Kupatilo je tehnički najzahtevnija prostorija u svakom stanu ili hotelu jer je svakodnevno izloženo vodi, pari, temperaturnim promenama i sredstvima za čišćenje. Pravilnim izborom keramike izbegavate klizave podove, tamnjenje fuga i skupe popravke već nakon nekoliko godina.",
      en: "Bathrooms are the most technically demanding rooms in any residence or hotel, exposed daily to moisture, steam, thermal shifts, and cleaning agents. Selecting the right ceramic specification prevents slippery floors, stained joints, and premature repairs.",
    },
    sections: [
      {
        heading: {
          sr: "1. Granitna keramika (gres porculan) naspram klasične keramike",
          en: "1. Porcelain Stoneware vs. Traditional Ceramic Body",
        },
        paragraphs: [
          {
            sr: "Za podove kupatila i walk-in tuš zone uvek preporučujemo gres porculan (granitnu keramiku) čije je upijanje vode ispod 0.5%. Takva pločica je kompaktna u celom preseku, otporna na udarce i idealna kada u kupatilu postoji podno grejanje.",
            en: "For bathroom floors and barrier-free walk-in showers, we consistently specify porcelain stoneware with water absorption below 0.5%. Dense throughout its body, it resists impact and conducts underfloor heating efficiently.",
          },
          {
            sr: "Na zidovima možete koristiti ili iste gres ploče radi monolitnog izgleda ili lakše zidne rektifikovane pločice koje se lakše buše za montažu galanterije i ormarića.",
            en: "On walls, you can either continue the same porcelain slabs for a monolithic spa aesthetic or use lighter rectified wall ceramics for easier drilling of accessories and vanities.",
          },
        ],
      },
      {
        heading: {
          sr: "2. Veličina formata u malim i srednjim kupatilima",
          en: "2. Slab Formats in Compact and Mid-Sized Bathrooms",
        },
        paragraphs: [
          {
            sr: "Jedna od najčešćih zabluda je da u malo kupatilo moraju ići male pločice. U praksi je suprotno: rektifikovane ploče formata 60×60 ili 120×60 cm sa mikro-fugom od 1.5 do 2 mm u boji pločice stvaraju mirnu, neprekinutu površinu koja vizuelno povećava prostor.",
            en: "A common misconception is that small bathrooms require small tiles. In practice, rectified 60×60 or 120×60 cm slabs installed with color-matched 1.5–2 mm joints eliminate visual grid clutter and make compact bathrooms feel substantially larger.",
          },
        ],
        bullets: [
          {
            sr: "Za pod walk-in tuša sa linearnom kanalicom birajte ploče koje omogućavaju čist jednosmerni pad (1.5–2%).",
            en: "For walk-in showers with linear drains, select slabs allowing a clean single-plane 1.5–2% drainage slope.",
          },
          {
            sr: "Za podne površine obavezno tražite oznaku protivkliznosti R10 (mat ili saten-mat završna obrada).",
            en: "Always verify an R10 slip-resistance rating (matte or satin-matte finish) for wet bathroom floors.",
          },
          {
            sr: "U kupatilima sa tvrdom vodom, topli travertin, peščani i svetli mermerni tonovi mnogo bolje sakrivaju kapljice kamenca od crnih površina.",
            en: "In hard-water areas, warm travertine, sand, and soft marble tones conceal limescale droplets far better than jet-black surfaces.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Pre kupovine pločica obavezno dodajte 10–12% rezerve na čistu kvadraturu zidova i poda zbog gerovanja uglova, sečenja oko niša i čuvanja nekoliko rezervnih komada iz iste šarže (kalibra i tona).",
      en: "Always order 10–12% over net square meterage to account for 45° mitered cuts, niche framing, and keeping spare tiles from the exact same production batch (caliber and shade).",
    },
  },
  {
    slug: "zasto-je-hidroizolacija-vazna-pre-postavljanja-keramike",
    publishedAt: "2026-05-31",
    readingMinutes: 5,
    category: { sr: "Hidroizolacija", en: "Waterproofing" },
    title: {
      sr: "Zašto je hidroizolacija ključna faza pre postavljanja keramike",
      en: "Why Certified Waterproofing Is Critical Before Laying Any Tile",
    },
    excerpt: {
      sr: "Sama pločica i cementna fuga nisu vodonepropusna barijera. Saznajte kako pravilno izvedena dvokomponentna hidroizolacija štiti vaš i susedne stanove.",
      en: "Tiles and cement grout alone are not waterproof barriers. Learn how multi-layer waterproofing membranes protect your property from hidden structural leaks.",
    },
    heroImage: "/images/references/pre-posle-03.webp",
    intro: {
      sr: "Najveća i najskuplja greška pri renoviranju kupatila ili terase jeste oslanjanje na to da će pločice i lepak zadržati vodu. Cementne fuge su kapilarno propusne, a mikro-pomeranja objekta vremenom stvaraju naprezanja u uglovima.",
      en: "The costliest mistake in bathroom or terrace remodeling is assuming ceramic tiles and adhesive will stop water penetration. Cementitious grout absorbs capillary moisture, while building settlement stresses structural corners.",
    },
    sections: [
      {
        heading: {
          sr: "Šta čini potpun sistem hidroizolacije",
          en: "Components of a Complete Waterproofing System",
        },
        paragraphs: [
          {
            sr: "Profesionalna hidroizolacija nikada nije samo jedan premaz četkom. To je povezan, elastičan sistem koji mora da premosti sve kritične tačke gde se spajaju različiti materijali i ravni.",
            en: "Certified waterproofing is never a single brush coat. It is a continuous, elastic membrane engineered to bridge every junction where planes and plumbing penetrations meet.",
          },
        ],
        bullets: [
          {
            sr: "Priprema i prajmerisanje podloge radi vezivanja prašine i ujednačavanja upojnosti.",
            en: "Substrate cleaning and deep priming to bind dust and equalize suction.",
          },
          {
            sr: "Utapanje gumiranih dilatacionih traka na svim spojevima zid-pod i u vertikalnim uglovima tuš kabine.",
            en: "Embedding elastomeric sealing tapes along all wall-to-floor perimeters and vertical shower corners.",
          },
          {
            sr: "Postavljanje hidroizolacionih manžetni oko vodovodnih izvoda i prirubnice slivnika ili kanalice.",
            en: "Sealing pipe collars around water outlets and integrating the linear drain flange.",
          },
          {
            sr: "Nanošenje najmanje dva unakrsna sloja polimercementne ili fleksibilne mase uz poštovanje vremena sušenja.",
            en: "Applying at least two cross-directional coats of flexible polymer-cement membrane with full curing intervals.",
          },
        ],
      },
      {
        heading: {
          sr: "Koje zone moraju biti zaštićene",
          en: "Mandatory Waterproofing Zones",
        },
        paragraphs: [
          {
            sr: "U kupatilu se obavezno izoluje kompletna površina poda sa podizanjem na zidove najmanje 15 cm, dok se u zoni tuša i kade hidroizolacija podiže minimum do 200 cm visine (iznad glave tuša). Na otvorenim terasama hidroizolacija mora biti otporna na mraz i pozitivni pritisak vode.",
            en: "Every bathroom requires full-floor waterproofing turned up 15 cm onto walls, while shower and bathtub enclosures must be waterproofed to at least 200 cm height. Exterior terraces demand frost-resistant two-component elastic systems.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Cena kvalitetne hidroizolacije čini tek mali procenat ukupnog budžeta kupatila, a sprečava štetu koja zahteva kompletno razbijanje gotovih pločica.",
      en: "Proper waterproofing accounts for a fraction of a bathroom's budget while preventing water damage that would otherwise require complete demolition.",
    },
  },
  {
    slug: "veliki-formati-plocica-kada-su-dobar-izbor",
    publishedAt: "2026-05-31",
    readingMinutes: 5,
    category: { sr: "Veliki formati", en: "Large-Format Slabs" },
    title: {
      sr: "Veliki formati pločica (XXL keramika): prednosti i pravila ugradnje",
      en: "Large-Format Porcelain Slabs (XXL Tiles): Benefits & Installation Rules",
    },
    excerpt: {
      sr: "Ploče dimenzija 120×60, 100×100 i 120×120 cm donose izgled luksuznog monolitnog kamena, ali zahtevaju potpuno drugačiju pripremu i alat pri ugradnji.",
      en: "120×60, 100×100, and 120×120 cm slabs deliver monolithic stone luxury — provided the substrate flatness and adhesive protocol meet strict engineering tolerances.",
    },
    heroImage: "/images/editorial/b2b-commercial.webp",
    intro: {
      sr: "Veliki formati keramike postali su standard u savremenoj stambenoj i komercijalnoj arhitekturi. Manji broj fuga znači čistiju geometriju prostora, verniji prikaz mermernih i kamenih žila i znatno lakše održavanje higijene.",
      en: "Large-format porcelain slabs have become the benchmark in contemporary residential and hospitality architecture. Fewer joints create uninterrupted stone veining, calmer geometry, and far easier cleaning.",
    },
    sections: [
      {
        heading: {
          sr: "Tehnički preduslovi za besprekoran rezultat",
          en: "Technical Prerequisites for Flawless Slab Tiling",
        },
        paragraphs: [
          {
            sr: "Što je pločica veća, to podloga mora biti ravnija. Dok se kod malih formata sitne neravnine mogu korigovati slojem lepka, kod ploča od 120 cm odstupanje podloge ne sme prelaziti 2 mm na dužini letve od 2 metra.",
            en: "The larger the slab, the tighter the substrate tolerance. For 120 cm formats, floor and wall deviation must not exceed 2 mm under a 2-meter straightedge prior to tiling.",
          },
          {
            sr: "Obavezna je primena metode obostranog lepljenja (butter-floating): nazubljenom gletericom lepak se nanosi u jednom pravcu na podlogu i na poleđinu pločice, čime se uz vibraciono utiskivanje istiskuje vazduh i postiže 100% kontakt.",
            en: "Double-buttering is non-negotiable: deformable C2TE S1/S2 adhesive is troweled directionally onto both substrate and slab back, then vibrated to eliminate air pockets and achieve full coverage.",
          },
        ],
      },
      {
        heading: {
          sr: "Kada su veliki formati najbolji izbor",
          en: "Where Large Formats Excel",
        },
        paragraphs: [
          {
            sr: "Odlični su za otvorene dnevne zone sa podnim grejanjem, reprezentativne hotelske lobije, poslovne prostore i moderna kupatila gde jedna ili dve vertikalne ploče pokrivaju celu visinu tuš kabine.",
            en: "They excel in open-plan living areas with radiant heating, hotel lobbies, retail showrooms, and modern bathrooms where two slabs span floor to ceiling.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Za ploče dužine 120 cm i veće nikada ne koristite obične krute lepkove (C1) — isključivo deformabilne fleksibilne lepkove klase C2TE S1 ili S2.",
      en: "Never install slabs 120 cm or larger with rigid C1 mortar — strictly specify deformable C2TE S1 or S2 adhesives to absorb thermal expansion.",
    },
  },
  {
    slug: "kako-odrzavati-keramicke-plocice-i-fuge",
    publishedAt: "2026-05-31",
    readingMinutes: 4,
    category: { sr: "Održavanje", en: "Maintenance" },
    title: {
      sr: "Kako pravilno održavati keramičke pločice i fuge da traju decenijama",
      en: "How to Properly Maintain Ceramic Tiles and Grout Joints for Decades",
    },
    excerpt: {
      sr: "Od prvog čišćenja cementnog vela nakon ugradnje do redovne nege mat, poliranih i protivkliznih površina bez oštećenja fuga.",
      en: "From initial post-installation grout-haze removal to everyday care for matte, polished, and textured porcelain without degrading joints.",
    },
    heroImage: "/images/references/gotovi-01.webp",
    intro: {
      sr: "Kvalitetno ugrađena keramika je jedna od najtrajnijih obloga u građevinarstvu, ali pogrešna hemijska sredstva — posebno agresivne kiseline na cementnim fugama ili voskovi na mat pločicama — mogu narušiti njen izgled.",
      en: "Properly installed porcelain stoneware lasts decades, yet harsh acidic cleaners on cement grout or wax-heavy soaps on matte tiles can dull surfaces prematurely.",
    },
    sections: [
      {
        heading: {
          sr: "Prvo čišćenje nakon završetka radova",
          en: "Initial Post-Installation Cleaning",
        },
        paragraphs: [
          {
            sr: "Najvažniji korak u veku trajanja keramike jeste uklanjanje takozvanog cementnog vela nakon fugovanja. Ako se mikroskopski sloj fug-mase ostavi da očvrsne na mat ili strukturiranoj pločici, on će kasnije privlačiti prljavštinu.",
            en: "The single most important maintenance step occurs right after grouting: removing microscopic cementitious haze before it cures into textured pores and traps everyday dirt.",
          },
        ],
      },
      {
        heading: {
          sr: "Redovno održavanje bez oštećenja fuga",
          en: "Routine Care Without Eroding Grout",
        },
        paragraphs: [
          {
            sr: "Za svakodnevno pranje koristite pH-neutralna sredstva rastvorena u toploj vodi i mikrofiber krpu. Izbegavajte sredstva koja sadrže laneno ulje ili vosak jer na neupojnom gres porculanu ostavljaju lepljiv film na kom ostaju otisci stopala.",
            en: "For routine cleaning, use warm water with a pH-neutral cleaner and a microfiber mop. Avoid oil-based soaps or waxes, which leave a tacky film on non-porous porcelain that attracts footprints.",
          },
          {
            sr: "Ako imate jak kamenac u tuš zoni, pre upotrebe blagog kiselog sredstva uvek prvo pokvasite cementne fuge čistom vodom kako kiselina ne bi prodrla u pore fuge, pa potom dobro isperite.",
            en: "When descaling shower glass or tiles, pre-wet cement grout lines with clean water first so mild descalers do not burn into dry joints, then rinse thoroughly.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "U zonama izloženim masnoćama, kozmetici i čestim pranjima razmotrite dvokomponentnu epoksidnu fugu koja je 100% neupojna i trajno zadržava boju.",
      en: "In heavy-duty showers and commercial kitchens, specify two-component epoxy grout for 100% stain immunity and permanent color stability.",
    },
  },
  {
    slug: "razlika-izmedju-zidnih-i-podnih-plocica",
    publishedAt: "2026-05-31",
    readingMinutes: 4,
    category: { sr: "Tehnički vodič", en: "Technical Specs" },
    title: {
      sr: "Tehnička razlika između zidnih i podnih pločica: gde šta ugraditi",
      en: "Technical Differences Between Wall and Floor Tiles Explained",
    },
    excerpt: {
      sr: "Da li podna pločica može na zid, a zidna na pod? Objašnjenje gustine presovanja, upijanja vode, PEI klase habanja i protivkliznosti.",
      en: "Can floor tiles go on walls, and vice versa? Understanding body density, water absorption, PEI abrasion classes, and slip ratings.",
    },
    heroImage: "/images/references/gotovi-02.webp",
    intro: {
      sr: "Iako na prvi pogled u salonu mogu izgledati slično, klasična zidna keramika i podni gres porculan proizvode se različitim tehnologijama presovanja i pečenja, što direktno određuje njihovu nosivost i otpornost.",
      en: "Though they may look alike on a showroom board, wall-body ceramics and floor-rated porcelain stoneware differ fundamentally in pressing force, firing temperature, and mechanical strength.",
    },
    sections: [
      {
        heading: {
          sr: "Ključne mehaničke razlike",
          en: "Core Mechanical Differences",
        },
        paragraphs: [
          {
            sr: "Podne pločice (posebno granitna keramika pečena na preko 1200°C) projektovane su da izdrže pritisak nameštaja, pad teških predmeta, abraziju obuće i cikluse smrzavanja. Zidne pločice od bele ili crvene gline su lakše, poroznije i imaju glazuru fokusiranu na estetiku, a ne na trenje obuće.",
            en: "Floor porcelain (fired above 1,200°C) withstands point loads, dropped objects, shoe grit abrasion, and frost. Traditional wall tiles have a lighter, more porous body optimized for vertical adhesion and easy drilling.",
          },
        ],
        bullets: [
          {
            sr: "Podna gres pločica MOŽE se bez problema ugraditi i na zid uz upotrebu odgovarajućeg fleksibilnog lepka (klasa C2TE).",
            en: "Floor-rated porcelain slabs CAN always be installed on walls using high-grab C2TE flexible adhesive.",
          },
          {
            sr: "Zidna pločica NE SME se postavljati na pod jer će pod opterećenjem brzo naprsnuti ili se izlizati.",
            en: "Wall-only ceramic tiles MUST NEVER be laid on floors, where foot traffic and point loads will crack or wear through the glaze.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Oblaganje i poda i zidova istom podnom gres kolekcijom (uz R10 mat za pod i polirani/saten za zid) daje najusklađeniji arhitektonski izgled prostora.",
      en: "Using a unified porcelain collection across floors and walls (pairing R10 matte underfoot with satin or polished finishes vertically) yields the cleanest architectural continuity.",
    },
  },
  {
    slug: "sta-utice-na-cenu-keramicarskih-radova",
    publishedAt: "2026-05-31",
    readingMinutes: 5,
    category: { sr: "Planiranje budžeta", en: "Project Budgeting" },
    title: {
      sr: "Šta realno utiče na cenu keramičarskih radova po kvadratu i poziciji",
      en: "What Actually Determines the Cost of Professional Tiling Works",
    },
    excerpt: {
      sr: "Zašto se ozbiljna ponuda ne svodi na jednu paušalnu cifru — uloga stanja podloge, formata ploča, gerovanja ivica pod 45° i hidroizolacije.",
      en: "Why transparent contracting quotes go beyond a flat per-square-meter guess — factoring substrate flatness, XXL formats, 45° mitering, and waterproofing.",
    },
    heroImage: "/images/references/gotovi-05.webp",
    intro: {
      sr: "Pri planiranju adaptacije kupatila ili gradnje objekta, investitori često porede ponude gledajući samo osnovnu cenu lepljenja po m². Međutim, stvarni kvalitet i trajnost zavise od pripremnih i završnih pozicija koje prave razliku između prosečnog i vrhunskog rada.",
      en: "When tendering renovations or new builds, comparing headline per-m² laying rates alone hides critical quality variables. True durability lies in preparation and finishing line items.",
    },
    sections: [
      {
        heading: {
          sr: "Pet faktora koji formiraju tačnu ponudu",
          en: "Five Technical Factors Shaping an Accurate Proposal",
        },
        paragraphs: [
          {
            sr: "Transparentan predmer keramičarskih radova razdvaja pripremu od same ugradnje i obrade detalja, kako na gradilištu ne bi bilo nepredviđenih troškova.",
            en: "A structured Bill of Quantities separates substrate engineering from slab laying and fine detailing, eliminating surprise change orders on site.",
          },
        ],
        bullets: [
          {
            sr: "Stanje podloge: demontaža stare keramike, malterisanje krivih zidova i izlivanje samonivelišuće mase.",
            en: "Substrate condition: demolition of old tiles, wall plumb rendering, and self-leveling floor compounds.",
          },
          {
            sr: "Sistem hidroizolacije: broj slojeva, dužni metri ugaonih traka i obrada walk-in tuš kanalica.",
            en: "Waterproofing scope: membrane coats, linear meters of corner sealing tape, and flush drain integration.",
          },
          {
            sr: "Format i tip keramike: ugradnja XXL ploča (120×60, 120×120 cm) ili sitnog mozaika zahteva više vremena i specijalizovan alat od standardnog formata 30×60 cm.",
            en: "Slab scale: handling 120×120 cm slabs or fine mosaics requires specialized tooling and labor compared to standard 30×60 cm tiles.",
          },
          {
            sr: "Završni detalji: brušenje spoljnih uglova pod 45° (gerovanje), izrada ugradnih niša, obzidi vodokotlića i epoksidno fugovanje.",
            en: "Architectural detailing: 45° mitered corners, custom recessed shower niches, cistern boxing, and epoxy grouting.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Uvek tražite specifikaciju po stavkama (priprema, hidroizolacija, polaganje, gerovanje, silikoniranje) — to štiti i klijenta i izvođača i garantuje dogovoreni standard.",
      en: "Always request an itemized scope covering substrate prep, waterproofing, laying, mitering, and sealing — ensuring full clarity and guaranteed quality.",
    },
  },
  {
    slug: "kako-uklopiti-boju-fuga-sa-plocicama",
    publishedAt: "2026-05-31",
    readingMinutes: 4,
    category: { sr: "Dizajn i detalji", en: "Design & Detailing" },
    title: {
      sr: "Kako pravilno uklopiti boju i vrstu fuga sa keramičkim pločicama",
      en: "How to Pair Grout Color and Chemistry with Your Ceramic Tiles",
    },
    excerpt: {
      sr: "Ton-u-ton za monolitni efekat velikih ploča ili naglašena mreža kod manjih formata — praktična pravila za izbor boje i širine fuge.",
      en: "Tone-on-tone joints for seamless large slabs vs. graphic contrast on small formats — practical rules for joint width and color matching.",
    },
    heroImage: "/images/references/gotovi-04.webp",
    intro: {
      sr: "Boja fuge može potpuno promeniti percepciju iste pločice. Pogrešan ton fuge može vizuelno iseckati skupe mermerne ploče na kvadratnu mrežu, dok dobro pogođena nijansa spaja zid u jedinstvenu kamenu površinu.",
      en: "Grout shade dramatically alters how any tile reads once installed. A mismatched joint can chop luxury marble slabs into a busy grid, whereas a matched tone merges them into a unified stone plane.",
    },
    sections: [
      {
        heading: {
          sr: "Pravilo osnovnog tona kod mermera, kamena i drveta",
          en: "Matching the Base Tone on Marble, Stone & Wood Looks",
        },
        paragraphs: [
          {
            sr: "Kod pločica sa šarom (mermer, travertin, beton, drvo) boju fuge uvek birajte prema dominantnoj pozadinskoj boji pločice, a ne prema boji žile. Kod keramičkih dasaka u dezenu drveta fuga treba da bude za pola tona tamnija od daske kako bi pod podsećao na prirodan parket.",
            en: "For veined marble, travertine, or concrete tiles, match grout to the dominant background field rather than the contrasting vein. For wood-look planks, pick a shade slightly darker than the plank body to mimic natural floorboards.",
          },
          {
            sr: "Na podovima u hodnicima i kuhinjama izbegavajte čisto belu cementnu fugu — toplo siva, bež-siva (jasmin/manhatan) ili antracit nijansa zadržavaju uredan izgled mnogo duže.",
            en: "Avoid pure white cementitious grout on high-traffic entryways and kitchen floors; warm light-grey, taupe, or charcoal tones stay pristine year after year.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Unutrašnje uglove (spojeve dva zida i spoj zida i poda) nikada ne ispunjavajte krutom fug-masom, već sanitarnim silikonom u identičnom fabričkom kodu boje kao fuga.",
      en: "Never pack internal movement corners (wall-to-wall or wall-to-floor) with rigid grout — always seal them with color-matched sanitary silicone from the same manufacturer palette.",
    },
  },
  {
    slug: "stone-look-plocice-u-modernom-enterijeru",
    publishedAt: "2026-05-31",
    readingMinutes: 4,
    category: { sr: "Trendovi u arhitekturi", en: "Architectural Trends" },
    title: {
      sr: "Stone-look keramika u modernom enterijeru: izgled kamena bez njegovih mana",
      en: "Stone-Look Porcelain in Modern Interiors: Natural Aesthetics Without Porosity",
    },
    excerpt: {
      sr: "Zašto arhitekte i investitori sve češće biraju keramiku u efektu travertina, krečnjaka i škriljca umesto osetljivog prirodnog kamena.",
      en: "Why architects increasingly specify travertine, limestone, and slate-effect porcelain over porous natural quarry stone.",
    },
    heroImage: "/images/references/gotovi-07.webp",
    intro: {
      sr: "Prirodni kamen poput travertina i peščanika poseduje neponovljivu toplinu, ali je istovremeno mekan, upija vodu i ulja i zahteva redovno hemijsko impregniranje. Savremena gres keramika visoke rezolucije rešava upravo taj problem.",
      en: "Natural limestone and travertine radiate organic warmth, yet remain soft, porous, and vulnerable to acid etching. High-definition porcelain stoneware captures their tactile soul without maintenance vulnerabilities.",
    },
    sections: [
      {
        heading: {
          sr: "Prednosti kamene keramike u stambenim i komercijalnim prostorima",
          en: "Advantages Across Residential & Commercial Projects",
        },
        paragraphs: [
          {
            sr: "Zahvaljujući više različitih grafičkih lica u okviru iste serije, kvalitetna stone-look kolekcija nema veštačko ponavljanje šare. Površina je taktilna, prijatna pod stopalom, potpuno otporna na hemikalije i idealna za povezivanje dnevnog boravka i spoljašnje terase istim dezenom.",
            en: "With multiple distinct graphic faces per series, premium stone-look porcelain avoids artificial pattern repetition while allowing seamless indoor-to-outdoor continuity (R10 indoors, R11 on the adjoining terrace).",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Pri polaganju stone-look pločica otvaramo više kutija istovremeno i mešamo ploče kako bi raspored prirodnih mineralnih tonova bio potpuno autentičan.",
      en: "During installation, our tilers pull from multiple boxes simultaneously to blend subtle mineral shade variations organically across the floor.",
    },
  },
  {
    slug: "najcesce-greske-pri-izboru-plocica",
    publishedAt: "2026-05-31",
    readingMinutes: 5,
    category: { sr: "Saveti sa terena", en: "Field Advice" },
    title: {
      sr: "Najčešće greške pri kupovini i ugradnji pločica (i kako ih sprečiti)",
      en: "The Most Common Tile Selection & Installation Mistakes (and How to Avoid Them)",
    },
    excerpt: {
      sr: "Kupovina tačne kvadrature bez rezerve, neproveravanje kalibra na kutijama, pogrešno osvetljenje u salonu i loš raspored rezova u uglovima.",
      en: "Ordering zero wastage, ignoring box caliber codes, testing under showroom spotlights, and poor corner cut planning.",
    },
    heroImage: "/images/references/pre-posle-01.webp",
    intro: {
      sr: "Iz iskustva na desetinama adaptacija i gradilišta, većina problema sa keramikom nastaje još pre nego što prva pločica bude zalepljena — pogrešnom procenom količine, klase protivkliznosti ili nepripremljenim instalacijama.",
      en: "Across dozens of renovations and commercial sites, most costly tiling setbacks originate before adhesive is even mixed — through quantity miscalculations, mismatched batch codes, or uncoordinated MEP rough-ins.",
    },
    sections: [
      {
        heading: {
          sr: "Četiri greške koje najčešće viđamo na terenu",
          en: "Four Costly Mistakes Seen on Construction Sites",
        },
        paragraphs: [
          {
            sr: "Obratite pažnju na sledeće tačke pre poručivanja materijala i početka radova:",
            en: "Verify these four checkpoints before finalizing your tile order and starting site work:",
          },
        ],
        bullets: [
          {
            sr: "Kupovina bez 10–12% rezerve: naknadno dokupljivanje često donosi drugu šaržu (različit ton i milimetarski kalibar).",
            en: "Zero wastage allowance: reordering later often yields a different kiln batch with subtle shade or caliber shifts.",
          },
          {
            sr: "Visoki polirani sjaj na mokrim podovima: polirani gres izgleda raskošno na zidu, ali sa mokrim stopalima u kupatilu ili na ulazu predstavlja rizik od klizanja.",
            en: "High-gloss polished slabs on wet floors: stunning on walls, but hazardous underfoot when wet compared to R10 satin/matte.",
          },
          {
            sr: "Polaganje bez prethodnog suvo-laserskog rasporeda: rezultira uskim „kaiševima” od 3 cm u vidljivim uglovima prostorije.",
            en: "Skipping dry laser layout: leads to awkward narrow 3 cm sliver cuts in prominent room corners.",
          },
          {
            sr: "Lepljenje „na pogače” (tačkasto): strogo zabranjena praksa jer ostavlja šupljine ispod pločice koje pucaju pri prvom udarcu ili smrzavanju.",
            en: "Spot-bonding ('dot and dab'): an unacceptable shortcut leaving hollow voids that crack under point loads or frost.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Konsultujte keramičara pre konačne kupovine pločica — desetominutni pregled projekta štedi i novac na materijalu i vreme na gradilištu.",
      en: "Consult your tiling contractor before finalizing tile purchases — a brief technical review saves material waste and prevents layout compromises.",
    },
  },
  {
    slug: "koje-plocice-su-najbolje-za-kuhinju",
    publishedAt: "2026-05-31",
    readingMinutes: 4,
    category: { sr: "Kuhinjski enterijeri", en: "Kitchen Interiors" },
    title: {
      sr: "Koje pločice su najbolji izbor za pod i zid savremene kuhinje",
      en: "Choosing the Best Tiles for Contemporary Kitchen Floors and Backsplashes",
    },
    excerpt: {
      sr: "Kako uskladiti otpornost na mrlje, masnoću i pad posuđa sa estetikom kuhinjskih frontova i trpezarije.",
      en: "Balancing stain immunity, heat resistance, and impact strength with modern kitchen cabinetry and open dining zones.",
    },
    heroImage: "/images/catalog/marble-soft-60x60.webp",
    intro: {
      sr: "U modernim stanovima kuhinja je najčešće spojena sa trpezarijom i dnevnim boravkom, pa keramika mora istovremeno da izgleda reprezentativno i da podnese intenzivno kuvanje, prskanje ulja i često brisanje.",
      en: "In open-plan homes, kitchens merge directly into dining and living spaces — meaning ceramic surfaces must pair refined aesthetics with relentless resistance to oils, heat, and dropped cookware.",
    },
    sections: [
      {
        heading: {
          sr: "Kuhinjski pod vs. zid između elemenata",
          en: "Kitchen Flooring vs. Backsplash Cladding",
        },
        paragraphs: [
          {
            sr: "Za kuhinjski pod idealan je mat ili saten-mat gres porculan formata 60×60, 80×80 ili 60×120 cm sa R9/R10 površinom i blagom kamenom ili teraco teksturom koja ne pokazuje svaku kap vode.",
            en: "For kitchen floors, R9/R10 matte or satin porcelain stoneware in 60×60, 80×80, or 60×120 cm with subtle stone or terrazzo grain hides everyday splashes effortlessly.",
          },
          {
            sr: "Na zidu između donjih i gornjih elemenata imate dva vrhunska pravca: jednu veliku ploču 120×60 cm postavljenu horizontalno gotovo bez ijedne fuge iza šporeta, ili glaziranu metro/opeka pločicu (poput 7.5×30 ili 10×30 cm) sa epoksidnom fugom koja ne upija masnoću.",
            en: "For backsplashes, two approaches shine: a horizontal 120×60 cm slab creating a virtually joint-free backdrop behind the cooktop, or glazed artisanal 7.5×30 / 10×30 cm bricks grouted with stain-proof epoxy.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Precizno obeležavanje pozicija svih električnih utičnica pre lepljenja zidne keramike omogućava čisto dijamantsko bušenje bez naknadnih improvizacija.",
      en: "Mapping exact electrical outlet centers prior to backsplash tiling ensures crisp diamond-milled openings aligned cleanly with joint lines.",
    },
  },
  {
    slug: "kako-izabrati-plocice-za-terasu",
    publishedAt: "2026-05-31",
    readingMinutes: 5,
    category: { sr: "Spoljašnji radovi", en: "Exterior Tiling" },
    title: {
      sr: "Kako izabrati i ugraditi pločice za terasu da se nikada ne odlepe na mrazu",
      en: "How to Select and Install Terrace Tiles That Never Delaminate in Frost",
    },
    excerpt: {
      sr: "Mrazootpornost, R11 protivkliznost, pravilan pad od 1.5–2% i dvokomponentna hidroizolacija — ključna pravila za balkone i spoljašnje terase u našoj klimi.",
      en: "Frost resistance, R11 wet grip, 1.5–2% drainage slopes, and void-free bonding — essential engineering rules for balconies in continental climates.",
    },
    heroImage: "/images/catalog/outdoor-concrete-80x80.webp",
    intro: {
      sr: "Otvorene terase, lođe i spoljašnja stepeništa u klimi Srbije prolaze kroz ekstremne temperaturne raspone: leti se površina pločica na suncu zagreva i preko +60°C, dok zimi trpi cikluse leda i snega ispod -15°C.",
      en: "Open terraces and exterior stairs in Serbia endure harsh thermal swings — baking above +60°C under summer sun and freezing below -15°C through winter snow cycles.",
    },
    sections: [
      {
        heading: {
          sr: "Tri obavezna uslova za dugovečnu terasu",
          en: "Three Non-Negotiable Rules for Exterior Terraces",
        },
        paragraphs: [
          {
            sr: "Odlepljivanje pločica na terasi gotovo nikada nije krivica same pločice, već prodiranja vode u šupljine ispod nje koje se zimi zalede i podignu oblogu.",
            en: "Popped balcony tiles are rarely caused by the tile itself; they fail when water infiltrates hollow adhesive voids underneath, freezes, and expands.",
          },
        ],
        bullets: [
          {
            sr: "Isključivo mrazootporni gres porculan (upijanje vode < 0.5%) sa protivkliznom oznakom R11 za otvorene površine.",
            en: "Strictly frost-proof porcelain stoneware (< 0.5% water absorption) with an R11 slip rating for uncovered areas.",
          },
          {
            sr: "Formiran pad košuljice od 1.5% do 2% od objekta ka okapnici ili slivniku, prekriven dvokomponentnom elastičnom hidroizolacijom.",
            en: "A 1.5% to 2% screed slope away from thresholds, sealed with two-component elastic waterproofing and drip-edge profiles.",
          },
          {
            sr: "100% popunjenost fleksibilnim lepkom C2TE S1 (obostrano mazanje bez ijednog vazdušnog džepa) i ostavljanje elastičnih dilatacionih polja.",
            en: "100% void-free double-buttered C2TE S1 adhesive coverage paired with perimeter and field expansion joints.",
          },
        ],
      },
    ],
    keyTakeaway: {
      sr: "Svetliji kameni, peščani i drveni tonovi na otvorenim terasama trpe znatno manje termičko širenje na letnjem suncu od crnih pločica.",
      en: "Lighter stone, sand, and teak-wood tones experience lower thermal expansion stress on sun-exposed terraces than dark charcoal slabs.",
    },
  },
];
