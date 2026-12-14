# web-modern-ui — Modul 9: Eksplorasi Library Desain & UI Modern di Next.js 16

Praktikum Pemrograman Web — **Modul 9**. Website portofolio pribadi (Tugas Terstruktur,
Bab 3) yang menggabungkan komponen shadcn/ui dengan efek visual ala Aceternity UI,
ikon Lucide React, dan animasi Motion, di atas Next.js 16 + Tailwind CSS.

## Deployment (Modul 10 — Vercel)

- **Live deployment:** https://web-modern-ui-gamma.vercel.app
- **Repositori GitHub:** https://github.com/sapaat06/web-modern-ui
- Project Vercel terhubung ke repositori GitHub tersebut, sehingga setiap `push` ke
  branch `main` otomatis memicu build production baru di Vercel (Git-driven CI/CD).
- Environment variable yang dipakai: `NEXT_PUBLIC_APP_NAME` (diatur di Vercel —
  lihat `.env.example`; berkas `.env*` sudah masuk `.gitignore`).

## Library yang dipakai

| Library | Peran | Di mana |
| --- | --- | --- |
| shadcn/ui | `Button`, `Card`, `Badge` (copy-paste via CLI ke `src/components/ui/`) | `src/components/ui/` |
| Aceternity UI (style) | `Spotlight` (SVG blur, `animate-pulse`) & `AnimatedCard` (hover melayang) | `src/components/aceternity/` |
| Motion | Animasi masuk `initial/animate` + `whileHover` pada kartu proyek | `AnimatedCard.tsx` (`motion/react`) |
| Lucide React | Ikon UI: `Code2`, `Cpu`, `Layers`, `FolderGit2`, `Sparkles`, `ExternalLink`, dll. | `src/app/page.tsx` |
| Magic UI (referensi) | Gaya landing page SaaS/portofolio modern yang diadopsi pada hero & CTA | `src/app/page.tsx` |

## Struktur penting

```
src/
  app/
    page.tsx          # Hero (Spotlight), grid proyek, library, kontak + footer
    layout.tsx        # Metadata & font Geist
    globals.css       # Tema Tailwind v4 + shadcn
  components/
    ui/               # button.tsx, card.tsx, badge.tsx (shadcn/ui)
    aceternity/
      Spotlight.tsx
      AnimatedCard.tsx
  lib/utils.ts        # helper `cn`
components.json       # konfigurasi shadcn/ui
```

## Cara menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
```

Perintah lain:

```bash
npm run build      # build production
npm run lint       # ESLint
```

## Langkah pembuatan (sesuai modul)

```bash
npx create-next-app@latest web-modern-ui
npx shadcn@latest init -t next
npx shadcn@latest add button card badge
npm install motion lucide-react
```
