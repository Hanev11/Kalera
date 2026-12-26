import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PortfolioFilterList } from "./PortfolioFilterList";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getCmsData();
  return {
    title: "Portofolio Event",
    description: `Daftar proyek event yang telah dilaksanakan oleh ${site.namaPerusahaan}: Corporate Gathering, Seminar, dan Festival/Bazar.`,
    openGraph: {
      title: `Portofolio Event | ${site.namaPerusahaan}`,
      description: `Lihat dokumentasi dan peran ${site.namaPerusahaan} pada setiap proyek event yang telah terlaksana.`,
      url: "/portofolio",
    },
  };
}

export default async function PortfolioPage() {
  const data = await getCmsData();

  return (
    <>
      <section className="bg-surface pt-16 pb-24 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <SectionLabel>Portofolio</SectionLabel>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
              Karya &amp; proyek yang telah kami tangani.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Setiap proyek di bawah ini dikelola langsung oleh tim inti{" "}
              {data.site.namaPerusahaan} dengan standar persiapan yang rapi. Klik
              kartu proyek untuk membaca peran kami dan melihat galeri
              dokumentasi.
            </p>
          </Reveal>

          <div className="mt-12">
            <PortfolioFilterList
              events={data.events}
              companyName={data.site.namaPerusahaan}
            />
          </div>
        </div>
      </section>

      <CTA site={data.site} />
    </>
  );
}
