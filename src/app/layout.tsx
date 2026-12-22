import { siteConfig } from "@/config/siteConfig";
import { dictionaries } from "@/i18n/dictionaries";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/plus-jakarta-sans";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c1d15",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: dictionaries.sr.meta.siteTitle,
  description: dictionaries.sr.meta.siteDescription,
  icons: {
    icon: [
      { url: "/brand/davenetta-logo.svg", type: "image/svg+xml" },
      { url: "/brand/davenetta-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/davenetta-icon-512.png", sizes: "512x512", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sr-RS">
      <body className="min-h-dvh bg-travertine-50 text-ink-950 antialiased">{children}</body>
    </html>
  );
}
