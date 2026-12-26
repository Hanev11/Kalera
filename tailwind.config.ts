import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Token warna editorial Kalera Production — Emerald, Off-White & Gold
        surface: "#F9F8F3", // Off-white gading hangat
        ink: "#0E1F1A", // Deep forest-charcoal untuk kontras teks yang tajam
        muted: "#55625D", // Netral abu-sage hangat untuk teks sekunder
        sand: "#ECE9DF", // Permukaan linen hangat untuk pemisah halus
        accent: "#065F46", // Hijau Emerald utama (Royal Emerald)
        "accent-dark": "#044735", // Hijau Emerald gelap untuk hover & blok kontras
        gold: "#C6A15B", // Goresan emas (Champagne Gold)
        "gold-dark": "#9E7A38", // Emas tua untuk teks/angka beraksen dengan kontras baik
        "gold-soft": "#F4ECDC", // Sapuan emas lembut
      },
      fontFamily: {
        heading: ["var(--font-heading)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
