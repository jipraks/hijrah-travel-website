# Hijrah Travel — Landing Page

Landing page **Hijrah Travel** (agen perjalanan ibadah umroh, haji khusus, dan wisata halal) dengan
**Flat Design System**: tanpa shadow, blok warna tegas, tipografi geometris **Outfit**.

## 🚀 Live

https://jipraks.github.io/hijrah-travel-website/

## 🧰 Tech Stack

- **Vite** + **React** 19
- **Tailwind CSS v4** (design tokens di `src/index.css`)
- **lucide-react** (ikon)
- **GitHub Actions** → auto-deploy ke GitHub Pages setiap push ke `main`

## 📁 Struktur

```
src/
├── App.jsx                  # Komposisi semua section
├── index.css                # Design tokens (font Outfit, util container-x, focus-flat)
└── components/
    ├── ui/
    │   ├── Button.jsx       # Primitif tombol (5 varian, 3 ukuran)
    │   └── SectionHeading.jsx
    ├── Navbar.jsx           # Sticky nav + menu mobile
    ├── Hero.jsx             # Blok biru + komposisi geometris
    ├── Stats.jsx            # Angka multi-warna
    ├── Services.jsx         # Blok emerald, kartu color-block
    ├── Packages.jsx         # Pricing (tier populer lebih besar)
    ├── HowItWorks.jsx       # Blok gelap 4 langkah
    ├── Testimonials.jsx
    ├── FAQ.jsx              # Accordion border-2 tebal
    ├── CTA.jsx              # Blok amber + form konsultasi
    └── Footer.jsx
```

## 🛠️ Development

```bash
npm install
npm run dev       # development server
npm run build     # build produksi ke dist/
npm run preview   # preview hasil build
```

## ✏️ Mengubah Konten

Semua konten (paket, harga, FAQ, testimoni) berupa data array di bagian atas tiap komponen —
edit teksnya langsung tanpa menyentuh styling.

## 🎨 Design System

Flat design: **tanpa box-shadow**, feedback hover via *scale* & *color shift*,
blok warna untuk struktur section (putih / gray-100 / blue-500 / emerald-500 / amber-500 / gray-900),
radius `rounded-md`/`rounded-lg`, fokus aksesibel `ring-2 ring-offset-2 ring-blue-500`.
