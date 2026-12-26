"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { CmsSiteSettings } from "@/lib/cms-types";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { WhatsAppButton } from "./WhatsAppButton";

interface SiteShellProps {
  site: CmsSiteSettings;
  children: ReactNode;
}

/**
 * Menampilkan Navbar, Footer, dan tombol WhatsApp pada halaman publik,
 * serta menyembunyikannya pada panel khusus /admin.
 */
export function SiteShell({ site, children }: SiteShellProps) {
  const pathname = usePathname();
  const isAdminRoute = (pathname ?? "").startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar site={site} />
      <main className="flex-1">{children}</main>
      <Footer site={site} />
      <WhatsAppButton site={site} />
    </>
  );
}
