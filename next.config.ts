import type { NextConfig } from "next";

// Spisak svih 11 starih WordPress blog putanja iz korena domena davenetta.rs
const legacyBlogSlugs = [
  "kako-odabrati-plocice-za-kupatilo",
  "zasto-je-hidroizolacija-vazna-pre-postavljanja-keramike",
  "veliki-formati-plocica-kada-su-dobar-izbor",
  "kako-odrzavati-keramicke-plocice-i-fuge",
  "razlika-izmedju-zidnih-i-podnih-plocica",
  "sta-utice-na-cenu-keramicarskih-radova",
  "kako-uklopiti-boju-fuga-sa-plocicama",
  "stone-look-plocice-u-modernom-enterijeru",
  "najcesce-greske-pri-izboru-plocica",
  "koje-plocice-su-najbolje-za-kuhinju",
  "kako-izabrati-plocice-za-terasu",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 430, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    const blogRedirects = legacyBlogSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: `/blog/${slug}`,
      permanent: true,
    }));

    return [
      {
        source: "/pocetna",
        destination: "/",
        permanent: true,
      },
      ...blogRedirects,
      // Preusmerenje starih ugašenih WooCommerce putanja na izložbeni katalog
      {
        source: "/shop",
        destination: "/katalog",
        permanent: true,
      },
      {
        source: "/cart",
        destination: "/katalog",
        permanent: true,
      },
      {
        source: "/checkout",
        destination: "/kontakt",
        permanent: true,
      },
      {
        source: "/my-account",
        destination: "/kontakt",
        permanent: true,
      },
      {
        source: "/moj-nalog",
        destination: "/kontakt",
        permanent: true,
      },
      {
        source: "/product/:slug*",
        destination: "/katalog",
        permanent: true,
      },
      {
        source: "/product-category/:slug*",
        destination: "/katalog",
        permanent: true,
      },
      {
        source: "/povrat-novca-i-reklamacije",
        destination: "/uslovi-koriscenja",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
