import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();

// Zvanični logotip sa davenetta.rs
const BRAND_ASSETS = [
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/davenetta-site-icon-green-gold-512.png",
    outPath: "public/brand/davenetta-icon-512.png",
    format: "png",
    width: 512,
    height: 512,
  },
];

// Svih 13 autentičnih fotografija izvedenih radova sa /reference/
const REFERENCE_ASSETS = [
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Renoviranje-enterijera.png",
    outPath: "public/images/references/pre-posle-01.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Renoviranje-enterijera-3.png",
    outPath: "public/images/references/pre-posle-02.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Reference-Kupatilo.png",
    outPath: "public/images/references/pre-posle-03.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Renoviranje-kupatila-2.png",
    outPath: "public/images/references/pre-posle-04.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovipng.png",
    outPath: "public/images/references/gotovi-01.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovi2.png",
    outPath: "public/images/references/gotovi-02.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovi-3.png",
    outPath: "public/images/references/gotovi-03.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovi-4.png",
    outPath: "public/images/references/gotovi-04.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/kupatilo-led-plocice.jpg",
    outPath: "public/images/references/gotovi-05.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovi-5.png",
    outPath: "public/images/references/gotovi-06.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovi-9.png",
    outPath: "public/images/references/gotovi-07.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovi-10.png",
    outPath: "public/images/references/gotovi-08.webp",
    maxWidth: 1400,
  },
  {
    url: "https://davenetta.rs/wp-content/uploads/2026/05/Gotovi-radovi-11.png",
    outPath: "public/images/references/gotovi-09.webp",
    maxWidth: 1400,
  },
];

// Svih 30 modela pločica iz kataloga
const CATALOG_ASSETS = [
  // Zidne (6)
  { slug: "calacatta-gold-120x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/Calacatta-Gold-zidna-plocica.png" },
  { slug: "travertine-beige-60x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/Travertine-Beige-zidna-plocica.png" },
  { slug: "graphite-decor-20x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/Graphite-Decor-zidna-plocica.png" },
  { slug: "marble-line-25x75", url: "https://davenetta.rs/wp-content/uploads/2026/05/Marble-Line-zidna-plocica-25x75-1.png" },
  { slug: "stone-beige-30x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/Stone-Beige-zidna-plocica-30x60-1.png" },
  { slug: "wave-white-30x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/Wave-White-zidna-plocica-30x60-1.png" },
  // Podne (6)
  { slug: "soft-sand-100x100", url: "https://davenetta.rs/wp-content/uploads/2026/05/soft-sand.jpg" },
  { slug: "terrazzo-light-45x45", url: "https://davenetta.rs/wp-content/uploads/2026/05/terrazzo-light.jpg" },
  { slug: "urban-anthracite-60x120", url: "https://davenetta.rs/wp-content/uploads/2026/05/urban-anthracite.jpg" },
  { slug: "oak-beige-20x120", url: "https://davenetta.rs/wp-content/uploads/2026/05/oak-podna.jpg" },
  { slug: "concrete-sand-80x80", url: "https://davenetta.rs/wp-content/uploads/2026/05/ConcreteSand.jpg" },
  { slug: "stone-grey-60x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/Stone-Grey.jpg" },
  // Kupatilo (6)
  { slug: "onyx-pearl-60x120", url: "https://davenetta.rs/wp-content/uploads/2026/05/onyx-pearl.jpg" },
  { slug: "sage-relief-10x30", url: "https://davenetta.rs/wp-content/uploads/2026/05/Tribeca-sage.webp" },
  { slug: "cream-elegance-120x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/cream-elegance.jpg" },
  { slug: "pure-relief-25x75", url: "https://davenetta.rs/wp-content/uploads/2026/05/pure-relief.jpg" },
  { slug: "spa-grey-60x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/spa-grey.jpg" },
  { slug: "aqua-marble-30x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/aqua-marble.jpg" },
  // Kuhinja (6)
  { slug: "patchwork-blue-15x15", url: "https://davenetta.rs/wp-content/uploads/2026/05/patchwork-blue.jpg" },
  { slug: "marble-soft-60x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/marble-soft-kitchen.jpg" },
  { slug: "green-gloss-7-5x30", url: "https://davenetta.rs/wp-content/uploads/2026/05/green-gloss.png" },
  { slug: "sand-stone-30x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/sand-stone-kitchen.png" },
  { slug: "terrazzo-kitchen-20x20", url: "https://davenetta.rs/wp-content/uploads/2026/05/kitchen-terrazzo.jpg" },
  { slug: "metro-white-10x30", url: "https://davenetta.rs/wp-content/uploads/2026/05/metro-white.jpg" },
  // Spoljašnje (6)
  { slug: "outdoor-concrete-80x80", url: "https://davenetta.rs/wp-content/uploads/2026/05/outdoor-concrete.jpg" },
  { slug: "terrace-wood-20x120", url: "https://davenetta.rs/wp-content/uploads/2026/05/terrace-wood.jpg" },
  { slug: "balkan-stone-40x80", url: "https://davenetta.rs/wp-content/uploads/2026/05/balkan-stone-2.jpg" },
  { slug: "stone-anthracite-30x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/stone-anthracite2.jpg" },
  { slug: "terrace-sand-45x45", url: "https://davenetta.rs/wp-content/uploads/2026/05/terrace-sand.jpg" },
  { slug: "outdoor-grip-grey-60x60", url: "https://davenetta.rs/wp-content/uploads/2026/05/outdoot-grey.jpg" },
];

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) DavenettaAssetMigrator/1.0",
    },
  });
  if (!res.ok) {
    throw new Error(`Neuspešno preuzimanje ${url}: HTTP ${res.status}`);
  }
  const arr = await res.arrayBuffer();
  return Buffer.from(arr);
}

async function ensureDir(filePath) {
  await fs.mkdir(path.dirname(path.join(ROOT, filePath)), { recursive: true });
}

async function run() {
  console.log("Pokrećem preuzimanje i optimizaciju medijskih resursa...");

  // 1. Zvanični PNG znak
  for (const item of BRAND_ASSETS) {
    await ensureDir(item.outPath);
    const buf = await fetchBuffer(item.url);
    await sharp(buf)
      .resize(item.width, item.height, { fit: "contain" })
      .png({ compressionLevel: 9 })
      .toFile(path.join(ROOT, item.outPath));
    console.log(`[OK] Brend: ${item.outPath}`);
  }

  // 2. Reference (13 stvarnih fotografija)
  const refMeta = [];
  for (const item of REFERENCE_ASSETS) {
    await ensureDir(item.outPath);
    const buf = await fetchBuffer(item.url);
    const image = sharp(buf);
    const meta = await image.metadata();
    const targetWidth = Math.min(meta.width || item.maxWidth, item.maxWidth);
    const info = await image
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(ROOT, item.outPath));
    refMeta.push({ path: `/${item.outPath.replace(/^public\//, "")}`, width: info.width, height: info.height });
    console.log(`[OK] Referenca: ${item.outPath} (${info.width}x${info.height})`);
  }

  // 3. Katalog pločica (30 modela ujednačenih u 900x900 WebP sa blagim izoštravanjem teksture)
  for (const item of CATALOG_ASSETS) {
    const outPath = `public/images/catalog/${item.slug}.webp`;
    await ensureDir(outPath);
    const buf = await fetchBuffer(item.url);
    await sharp(buf)
      .resize(900, 900, { fit: "cover", position: "centre", kernel: sharp.kernel.lanczos3 })
      .sharpen({ sigma: 0.8 })
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(ROOT, outPath));
    console.log(`[OK] Pločica: ${outPath}`);
  }

  console.log("\nDimenzije referenci:", JSON.stringify(refMeta, null, 2));
  console.log("Svi medijski resursi uspešno preuzeti i optimizovani!");
}

run().catch((err) => {
  console.error("Greška u migraciji resursa:", err);
  process.exit(1);
});
