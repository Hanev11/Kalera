import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getCmsData } from "@/lib/cms";
import type { HomeSectionId } from "@/lib/cms-types";
import { About } from "@/components/sections/About";
import { CatalogPreview } from "@/components/sections/CatalogPreview";
import { CTA } from "@/components/sections/CTA";
import { Hero } from "@/components/sections/Hero";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { UpcomingEventsPreview } from "@/components/sections/UpcomingEventsPreview";
import { WhyUs } from "@/components/sections/WhyUs";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getCmsData();
  return {
    title: `${site.namaPerusahaan} — ${site.tagline}`,
    description: site.deskripsi,
    openGraph: {
      title: `${site.namaPerusahaan} — ${site.tagline}`,
      description: site.deskripsi,
      url: "/",
    },
  };
}

export default async function HomePage() {
  const data = await getCmsData();

  const sectionRenderers: Record<HomeSectionId, () => ReactNode> = {
    hero: () => <Hero key="hero" site={data.site} />,
    stats: () => <Stats key="stats" statistik={data.site.statistik} />,
    about: () => (
      <About key="about" site={data.site} totalEvents={data.events.length} />
    ),
    catalog: () => (
      <CatalogPreview key="catalog" catalog={data.catalog} site={data.site} />
    ),
    upcoming: () => (
      <UpcomingEventsPreview
        key="upcoming"
        upcomingEvents={data.upcomingEvents}
        site={data.site}
      />
    ),
    services: () => <Services key="services" services={data.services} />,
    portfolio: () => (
      <PortfolioPreview
        key="portfolio"
        events={data.events}
        site={data.site}
      />
    ),
    whyUs: () => (
      <WhyUs
        key="whyUs"
        companyShortName={data.site.namaSingkat || "Kalera"}
      />
    ),
    process: () => <Process key="process" />,
    testimonials: () => (
      <Testimonials key="testimonials" testimonials={data.testimonials} />
    ),
    cta: () => <CTA key="cta" site={data.site} />,
  };

  return (
    <>
      {data.homeLayout
        .filter((section) => section.enabled)
        .map((section) => sectionRenderers[section.id]?.())}
    </>
  );
}
