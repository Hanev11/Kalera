"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, RotateCcw } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const jenisEventOptions = [
  "Corporate Gathering / Outing",
  "Seminar / Talkshow / Workshop",
  "Festival / Bazar / Komunitas",
  "Product Launching / Aktivasi",
  "Produksi Panggung & Audio-Visual",
  "Lainnya / Konsultasi Awal",
];

interface ContactFormProps {
  companyName: string;
  whatsappNumber: string;
}

interface ContactFormState {
  nama: string;
  whatsapp: string;
  jenisEvent: string;
  pesan: string;
}

const initialState: ContactFormState = {
  nama: "",
  whatsapp: "",
  jenisEvent: jenisEventOptions[0],
  pesan: "",
};

/**
 * Form kontak interaktif yang langsung membentuk dan membuka tautan wa.me.
 */
export function ContactForm({ companyName, whatsappNumber }: ContactFormProps) {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const pesanLengkap = [
      `Halo Tim ${companyName}, saya ingin berkonsultasi mengenai rencana event:`,
      "",
      `• Nama: ${form.nama}`,
      `• Nomor WhatsApp: ${form.whatsapp}`,
      `• Jenis Event: ${form.jenisEvent}`,
      `• Pesan: ${form.pesan}`,
    ].join("\n");

    const url = buildWhatsAppUrl(whatsappNumber, pesanLengkap);

    setGeneratedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 lg:p-10">
      <h2 className="font-heading text-2xl font-bold tracking-tight text-ink">
        Kirim Detail Acara via WhatsApp
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Isi formulir singkat berikut. Saat dikirim, WhatsApp akan terbuka
        otomatis dengan format pesan yang sudah terisi rapi.
      </p>

      {generatedUrl ? (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-ink/15 bg-surface p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              strokeWidth={2}
            />
            <div>
              <p className="font-heading text-base font-bold text-ink">
                Pesan WhatsApp Siap Dikirim
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Tab WhatsApp telah dibuka secara otomatis. Jika belum terbuka
                karena pengaturan browser, klik tombol di bawah ini.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={generatedUrl} external variant="accent" size="md">
              <span>Buka WhatsApp Sekarang</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => {
                setGeneratedUrl(null);
                setForm(initialState);
              }}
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
              <span>Tulis Pesan Baru</span>
            </Button>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label
            htmlFor="contact-nama"
            className="block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            Nama Lengkap <span className="text-accent">*</span>
          </label>
          <input
            id="contact-nama"
            name="nama"
            type="text"
            required
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            placeholder="Contoh: Andi Pratama"
            className="mt-2 w-full rounded-xl border border-ink/15 bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-whatsapp"
            className="block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            Nomor WhatsApp <span className="text-accent">*</span>
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            required
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="Contoh: 0812-3456-7890"
            className="mt-2 w-full rounded-xl border border-ink/15 bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-jenis"
            className="block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            Jenis Event <span className="text-accent">*</span>
          </label>
          <select
            id="contact-jenis"
            name="jenisEvent"
            required
            value={form.jenisEvent}
            onChange={(e) => setForm({ ...form, jenisEvent: e.target.value })}
            className="mt-2 w-full rounded-xl border border-ink/15 bg-surface px-4 py-3 text-sm text-ink transition-colors focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {jenisEventOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-pesan"
            className="block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            Pesan &amp; Gambaran Acara <span className="text-accent">*</span>
          </label>
          <textarea
            id="contact-pesan"
            name="pesan"
            rows={4}
            required
            value={form.pesan}
            onChange={(e) => setForm({ ...form, pesan: e.target.value })}
            placeholder="Ceritakan estimasi tanggal, lokasi, perkiraan jumlah peserta, atau kebutuhan khusus acara Anda..."
            className="mt-2 w-full resize-none rounded-xl border border-ink/15 bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            variant="accent"
            size="lg"
            className="w-full sm:w-auto"
          >
            <span>Lanjutkan ke WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </Button>
        </div>
      </form>
    </div>
  );
}
