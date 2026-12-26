"use client";

import { useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { Image as ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadFieldProps {
  label: string;
  helperText?: string;
  value?: string;
  onChange: (newUrl: string) => void;
  aspectClass?: string;
  objectFit?: "cover" | "contain";
}

/**
 * Komponen reusable untuk mengunggah, mengganti, dan menghapus foto di halaman /admin.
 */
export function ImageUploadField({
  label,
  helperText,
  value = "",
  onChange,
  aspectClass = "aspect-video",
  objectFit = "cover",
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !result.url) {
        throw new Error(result.error || "Gagal mengunggah gambar.");
      }

      onChange(result.url);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat upload."
      );
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const hasImage = Boolean(value && value.trim().length > 0);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide text-ink uppercase">
          {label}
        </span>
        {hasImage ? (
          <span className="max-w-[180px] truncate text-[11px] text-muted">
            {value}
          </span>
        ) : null}
      </div>

      {/* Area Pratinjau Gambar */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-ink/15 bg-surface",
          aspectClass
        )}
      >
        {hasImage ? (
          <Image
            src={value}
            alt={label}
            fill
            sizes="420px"
            className={
              objectFit === "contain" ? "object-contain p-3" : "object-cover"
            }
          />
        ) : (
          <div className="placeholder-pattern-dots flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white text-muted">
              <ImageIcon className="h-4 w-4" strokeWidth={1.6} />
            </span>
            <span className="mt-2 text-xs font-medium text-muted">
              Belum ada foto (menggunakan placeholder)
            </span>
          </div>
        )}

        {uploading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/45 backdrop-blur-[1px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ink">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
              Mengunggah...
            </span>
          </div>
        ) : null}
      </div>

      {/* Tombol Aksi */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink bg-ink px-3.5 py-1.5 font-heading text-xs font-semibold text-surface transition-colors hover:border-accent hover:bg-accent disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" strokeWidth={2} />
          <span>{hasImage ? "Ganti Foto" : "Tambah / Upload Foto"}</span>
        </button>

        {hasImage ? (
          <button
            type="button"
            disabled={uploading}
            onClick={() => onChange("")}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 font-heading text-xs font-semibold text-ink transition-colors hover:border-red-600 hover:text-red-600 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Hapus</span>
          </button>
        ) : null}
      </div>

      {helperText ? (
        <p className="text-[11px] leading-relaxed text-muted">{helperText}</p>
      ) : null}

      {error ? (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
