"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

// Postavlja lang="en" na <html> kada korisnik pređe na englesku sekciju /en/...
export default function EnLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = "en";
    return () => {
      document.documentElement.lang = "sr-RS";
    };
  }, [pathname]);

  return <>{children}</>;
}
