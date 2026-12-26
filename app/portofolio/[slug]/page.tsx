import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  findCmsEventBySlug,
  findNextCmsEvent,
  getCmsData,
} from "@/lib/cms";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const dynamic = "force-dynamic";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCmsData();
  const event = findCmsEventBySlug(data.events, slug);

  if (!event) {
    return {
      title: "Event Tidak Ditemukan",
    };
  }

  return {
    title: event.judul,
    description: event.deskripsiSingkat,
    openGraph: {
      title: `${event.judul} | ${data.site.namaPerusahaan}`,
      description: event.deskripsiSingkat,
      url: `/portofolio/${event.slug}`,
    },
  };
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { slug } = await params;
  const data = await getCmsData();
  const event = findCmsEventBySlug(data.events, slug);

  if (!event) {
    notFound();
  }

  const nextEvent = findNextCmsEvent(data.events, event.slug);
  const waUrl = buildWhatsAppUrl(
    data.site.kontak.whatsappNumber,
    `Halo Tim ${data.site.namaPerusahaan}, saya tertarik berdiskusi mengenai penyelenggaraan event serupa "${event.judul}".`
  );

  return (
    <article className="bg-surface pt-12 pb-24 lg:pt-16 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/portofolio"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Kembali ke Portofolio</span>
        </Link>

        {/* Header Hero Event */}
        <Reveal className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel>{event.kategori}</SectionLabel>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
              {event.judul}
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {event.deskripsiSingkat}
            </p>
          </div>
        </Reveal>

        {/* Foto Hero Besar (tampil jika foto cover sudah diunggah) */}
        {event.coverImageUrl && event.coverImageUrl.trim().length > 0 ? (
          <Reveal delay={0.1} className="mt-10">
            <Placeholder
              ratio="16/9"
              label={event.coverLabel}
              sublabel={`${event.kategori} • ${event.lokasi} • ${event.tanggal}`}
              tone={event.tone}
              src={event.coverImageUrl}
            />
          </Reveal>
        ) : null}

        {/* Info Ringkas */}
        <Reveal
          delay={0.14}
          className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-ink/10 bg-white p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Klien
            </p>
            <p className="mt-2 font-heading text-base font-bold text-ink">
              {event.klien}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Lokasi
            </p>
            <p className="mt-2 font-heading text-base font-bold text-ink">
              {event.lokasi}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Tanggal / Tahun
            </p>
            <p className="mt-2 font-heading text-base font-bold text-ink">
              {event.tanggal}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Format Acara
            </p>
            <p className="mt-2 font-heading text-base font-bold text-ink">
              {event.skala}
            </p>
          </div>
        </Reveal>

        {/* Ringkasan & Peran */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Ringkasan Pelaksanaan
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {event.deskripsi}
            </p>

            <div className="mt-8">
              <Button href={waUrl} external variant="accent" size="md">
                <span>Diskusikan Event Serupa</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold tracking-tight text-ink">
                Peran {data.site.namaPerusahaan}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {event.peran.map((item, idx) => (
                  <li
                    key={`${item}-${idx}`}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink/85"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Galeri Dokumentasi (hanya menampilkan foto asli yang sudah diunggah) */}
        {event.galeri.some(
          (foto) => Boolean(foto.imageUrl && foto.imageUrl.trim().length > 0)
        ) ? (
          <section className="mt-20 border-t border-ink/10 pt-16">
            <Reveal>
              <SectionLabel>Galeri Dokumentasi</SectionLabel>
              <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Momen selama pelaksanaan acara
              </h2>
            </Reveal>

            <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {event.galeri
                .filter((foto) =>
                  Boolean(foto.imageUrl && foto.imageUrl.trim().length > 0)
                )
                .map((foto) => (
                  <StaggerItem key={foto.id}>
                    <figure className="space-y-3">
                      <Placeholder
                        ratio="4/3"
                        label={foto.label}
                        tone={foto.tone}
                        src={foto.imageUrl}
                      />
                      <figcaption className="text-xs leading-relaxed text-muted sm:text-sm">
                        {foto.keterangan}
                      </figcaption>
                    </figure>
                  </StaggerItem>
                ))}
            </StaggerGrid>
          </section>
        ) : null}

        {/* Navigasi Event Berikutnya */}
        {nextEvent && nextEvent.slug !== event.slug ? (
          <Reveal className="mt-20 border-t border-ink/10 pt-12">
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-ink/10 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Event Berikutnya
                </p>
                <p className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink">
                  {nextEvent.judul}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {nextEvent.kategori} • {nextEvent.lokasi}
                </p>
              </div>

              <Button
                href={`/portofolio/${nextEvent.slug}`}
                variant="primary"
                size="md"
              >
                <span>Lihat Event Berikutnya</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </div>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
