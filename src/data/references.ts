import type { ReferenceProject } from "@/types/content";

// Svih 13 autentičnih fotografija izvedenih radova sa davenetta.rs,
// obogaćenih preciznim inženjerskim opisima radova na srpskom i engleskom jeziku.

export const referenceProjects: ReferenceProject[] = [
  // --- TRANSFORMACIJE: PRE I POSLE (4) ---
  {
    id: "ref-pp-01",
    group: "pre-i-posle",
    featured: true,
    title: {
      sr: "Kompletna rekonstrukcija enterijera i podne keramike",
      en: "Complete Interior & Floor Tiling Reconstruction",
    },
    categoryLabel: {
      sr: "Pre i posle • Enterijer",
      en: "Before & After • Interior",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Demontaža stare obloge, nivelacija košuljice i polaganje granitne keramike",
      en: "Old flooring removal, screed leveling, and porcelain tile installation",
    },
    description: {
      sr: "Potpuna transformacija stambenog prostora: uklanjanje dotrajalih slojeva, mašinsko i ručno izravnavanje podloge samonivelišućom masom i precizna ugradnja rektifikovane keramike sa minimalnom fugom.",
      en: "Full residential transformation including substrate restoration, self-leveling compound preparation, and rectified porcelain tile installation with minimal grout joints.",
    },
    image: "/images/references/pre-posle-01.webp",
    width: 1400,
    height: 1050,
  },
  {
    id: "ref-pp-02",
    group: "pre-i-posle",
    featured: true,
    title: {
      sr: "Zamena podnih pločica i korekcija dilatacija",
      en: "Floor Tile Replacement & Expansion Joint Alignment",
    },
    categoryLabel: {
      sr: "Pre i posle • Podna keramika",
      en: "Before & After • Floor Ceramics",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Sanacija podloge, prajmerisanje i polaganje u C2TE S1 sistemu",
      en: "Substrate repair, priming, and C2TE S1 flexible adhesive system installation",
    },
    description: {
      sr: "Zamena dotrajale podne keramike modernim pločama otpornim na habanje, uz pun kontakt lepka (metoda obostranog nanošenja) radi trajne stabilnosti bez šupljina.",
      en: "Replacement of worn floor tiles with high-durability porcelain slabs using the double-buttering technique for 100% adhesive coverage and void-free stability.",
    },
    image: "/images/references/pre-posle-02.webp",
    width: 1400,
    height: 1050,
  },
  {
    id: "ref-pp-03",
    group: "pre-i-posle",
    featured: true,
    title: {
      sr: "Adaptacija kupatila sa walk-in tuš zonom",
      en: "Bathroom Renovation with Walk-In Shower Zone",
    },
    categoryLabel: {
      sr: "Pre i posle • Kupatilo",
      en: "Before & After • Bathroom",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Dvokomponentna hidroizolacija, padovi ka kanalici i zidno-podna keramika",
      en: "Two-component waterproofing, linear drain slope formation, and wall/floor tiling",
    },
    description: {
      sr: "Rekonstrukcija starog kupatila od nule: ugradnja hidroizolacionih traka na svim spojevima, formiranje preciznog pada u tuš zoni i oblaganje svetlom mermernom keramikom.",
      en: "Ground-up bathroom overhaul featuring corner waterproofing tapes, precision slope engineering toward a flush linear drain, and marble-effect ceramic cladding.",
    },
    image: "/images/references/pre-posle-03.webp",
    width: 1400,
    height: 788,
  },
  {
    id: "ref-pp-04",
    group: "pre-i-posle",
    featured: false,
    title: {
      sr: "Modernizacija kupatilskog prostora velikim formatima",
      en: "Bathroom Modernization with Large-Format Slabs",
    },
    categoryLabel: {
      sr: "Pre i posle • Kupatilo",
      en: "Before & After • Bathroom",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Kompletna priprema zidova, hidroizolacija i ugradnja pločica 120×60 cm",
      en: "Full wall plumb leveling, waterproofing, and 120×60 cm slab installation",
    },
    description: {
      sr: "Prelazak sa sitnih zastarelih pločica na savremene ploče velikog formata koje vizuelno proširuju prostor i drastično olakšavaju svakodnevno održavanje.",
      en: "Upgrading dated small-format tiles to seamless large-format slabs that visually expand the room and simplify long-term maintenance.",
    },
    image: "/images/references/pre-posle-04.webp",
    width: 1400,
    height: 788,
  },

  // --- IZVEDENI / GOTOVI RADOVI (9) ---
  {
    id: "ref-gr-05",
    group: "gotovi-radovi",
    featured: true,
    title: {
      sr: "Luksuzno kupatilo sa ambijentalnom LED rasvetom i nišama",
      en: "Luxury Bathroom with Integrated LED Niches",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Premijum kupatilo",
      en: "Completed • Luxury Bathroom",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Gerovanje ivica pod 45°, ugradne niše i skriveni LED profili",
      en: "45° mitered tile edges, recessed wall niches, and integrated LED channels",
    },
    description: {
      sr: "Precizno izvedene ugradne zidne niše sa uklopljenim aluminijumskim LED profilima i spojevima keramike obrađenim pod uglom od 45 stepeni bez spoljnih plastičnih lajsni.",
      en: "Custom recessed shower niches with flush aluminum LED channels and clean 45-degree mitered ceramic corners without exposed trim profiles.",
    },
    image: "/images/references/gotovi-05.webp",
    width: 1200,
    height: 1600,
  },
  {
    id: "ref-gr-01",
    group: "gotovi-radovi",
    featured: true,
    title: {
      sr: "Savremeno kupatilo u tonovima toplog kamena",
      en: "Contemporary Stone-Tone Residential Bathroom",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Stambeni objekat",
      en: "Completed • Residential",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Zidna i podna keramika sa usklađenom vodoodbojnom fugom",
      en: "Wall and floor stone-look ceramics with color-matched water-repellent grout",
    },
    description: {
      sr: "Usklađen kontinuitet fuga između zidnih i podnih obloga, besprekorna obrada otvora za podžbukne baterije i sanitarne elemente.",
      en: "Continuous grout line alignment across walls and floors with diamond-milled cutouts for concealed faucets and sanitary fixtures.",
    },
    image: "/images/references/gotovi-01.webp",
    width: 1000,
    height: 700,
  },
  {
    id: "ref-gr-02",
    group: "gotovi-radovi",
    featured: true,
    title: {
      sr: "Podna keramika visokog sjaja u dnevnoj zoni",
      en: "High-Precision Floor Tiling in Open Living Area",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Enterijer",
      en: "Completed • Interior Flooring",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Nivelatorski sistem polaganja na velikoj kvadraturi bez zubaca",
      en: "Lippage-free leveling system installation across open-plan floor space",
    },
    description: {
      sr: "Polaganje velikih podnih površina uz lasersku kontrolu ravnine i kontinuiteta šare kroz hodnik, kuhinju i dnevni boravak.",
      en: "Laser-leveled installation across hallways, kitchen, and living zones ensuring zero lippage and uninterrupted vein flow.",
    },
    image: "/images/references/gotovi-02.webp",
    width: 1000,
    height: 700,
  },
  {
    id: "ref-gr-03",
    group: "gotovi-radovi",
    featured: false,
    title: {
      sr: "Minimalističko kupatilo sa konzolnom sanitarijom",
      en: "Minimalist Bathroom with Wall-Hung Fixtures",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Kupatilo",
      en: "Completed • Bathroom",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Oblaganje ugradnog vodokotlića i kompletna hidroizolacija",
      en: "Concealed cistern cladding and certified wet-zone waterproofing",
    },
    description: {
      sr: "Čisto geometrijsko oblaganje obzida ugradnog vodokotlića ojačanim pločama i precizno sečenje keramike bez vidljivih prelaza.",
      en: "Reinforced concealed cistern boxing clad in rectified ceramics with seamless corner transitions.",
    },
    image: "/images/references/gotovi-03.webp",
    width: 1000,
    height: 700,
  },
  {
    id: "ref-gr-04",
    group: "gotovi-radovi",
    featured: false,
    title: {
      sr: "Kombinacija mermernog i drvenog dezena u kupatilu",
      en: "Marble & Wood-Effect Ceramic Contrast Bathroom",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Enterijer",
      en: "Completed • Interior Design",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Uklapanje dva različita formata keramike u istoj ravni",
      en: "Flush transition between two distinct tile thicknesses and formats",
    },
    description: {
      sr: "Arhitektonski spoj svetlog mermernog zida i toplih keramičkih dasaka u tuš kabini, izveden u idealnoj ravni uprkos različitim formatima.",
      en: "Architectural pairing of bright marble-look slabs and warm wood-effect porcelain planks aligned in a single flush plane.",
    },
    image: "/images/references/gotovi-04.webp",
    width: 1000,
    height: 700,
  },
  {
    id: "ref-gr-06",
    group: "gotovi-radovi",
    featured: false,
    title: {
      sr: "Komercijalni i stambeni ulazni hol",
      en: "Commercial & Residential Lobby Flooring",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Poslovni prostor",
      en: "Completed • Commercial Space",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Protivklizna granitna keramika visoke otpornosti na frekvenciju",
      en: "High-traffic slip-resistant porcelain stoneware installation",
    },
    description: {
      sr: "Ugradnja gres porculanske keramike namenjene intenzivnom pešačkom opterećenju, sa obradom sokli i stepenišnih prelaza.",
      en: "Heavy-duty porcelain stoneware laid for intensive foot traffic, complete with custom-cut ceramic skirting and threshold transitions.",
    },
    image: "/images/references/gotovi-06.webp",
    width: 1000,
    height: 700,
  },
  {
    id: "ref-gr-07",
    group: "gotovi-radovi",
    featured: false,
    title: {
      sr: "Monolitno kupatilo u antracit i kamenom tonu",
      en: "Monolithic Anthracite & Stone Bathroom",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Kupatilo",
      en: "Completed • Bathroom",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Tamna mat keramika sa zaštitom od tragova cementnog vela",
      en: "Dark matte porcelain installation with zero grout-haze finishing",
    },
    description: {
      sr: "Rad sa tamnim mat površinama zahteva posebnu disciplinu pri fugovanju i završnom hemijskom čišćenju kako bi površina ostala duboka i ujednačena.",
      en: "Dark matte ceramic surfaces finished with disciplined grout timing and specialized post-installation cleaning for a spotless, deep tone.",
    },
    image: "/images/references/gotovi-07.webp",
    width: 1000,
    height: 700,
  },
  {
    id: "ref-gr-08",
    group: "gotovi-radovi",
    featured: false,
    title: {
      sr: "Svetlo porodično kupatilo sa ugradnom tuš zonom",
      en: "Bright Family Bathroom with Flush Shower Drain",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Stambeni objekat",
      en: "Completed • Residential",
    },
    location: {
      sr: "Beograd",
      en: "Belgrade",
    },
    scope: {
      sr: "Sertifikovana hidroizolacija i kovert-sečenje pada ka slivniku",
      en: "Certified waterproofing and envelope-cut slope toward linear drain",
    },
    description: {
      sr: "Precizno izveden pad u nivou poda omogućava ulazak u tuš kabinu bez praga, uz maksimalnu bezbednost i lako održavanje.",
      en: "Barrier-free shower floor engineered with envelope cuts for rapid water drainage and effortless accessibility.",
    },
    image: "/images/references/gotovi-08.webp",
    width: 1000,
    height: 700,
  },
  {
    id: "ref-gr-09",
    group: "gotovi-radovi",
    featured: false,
    title: {
      sr: "Završna obrada zidnih i podnih površina u novogradnji",
      en: "Turnkey Wall & Floor Tiling in New Residential Build",
    },
    categoryLabel: {
      sr: "Gotovi radovi • Investiciona gradnja",
      en: "Completed • New Development",
    },
    location: {
      sr: "Beograd i okolina",
      en: "Belgrade Region",
    },
    scope: {
      sr: "Serijska preciznost po projektnoj dokumentaciji i rokovima investitora",
      en: "Specification-compliant execution delivered on developer schedule",
    },
    description: {
      sr: "Standardizovan kvalitet ugradnje za investicione stambeno-poslovne objekte uz strogu kontrolu vertikala, padova i završnog silikoniranja.",
      en: "Standardized quality control across multi-unit residential developments, checking wall plumbness, drainage slopes, and sanitary silicone seals.",
    },
    image: "/images/references/gotovi-09.webp",
    width: 1000,
    height: 700,
  },
];
