# DevPortfolio.ui (`web-modern-ui`)

Website portofolio pribadi modern untuk **Praktikum Pemrograman Web — Modul 9 & Modul 10**, dibangun menggunakan **Next.js 16** (App Router & Turbopack), **Tailwind CSS v4**, **shadcn/ui**, efek visual ala **Aceternity UI**, **Motion**, dan **Lucide React**, serta dideploy secara otomatis melalui **Vercel**.

## Live Deployment & Repositori

- **Live Deployment (Vercel):** <https://web-modern-ui-gamma.vercel.app>
- **Repositori GitHub:** <https://github.com/sapaat06/web-modern-ui>
- **Laporan Pengujian (Black-Box Testing):** [TESTING.md](./TESTING.md)

> Proyek Vercel terhubung langsung ke repositori GitHub ini, sehingga setiap `push` ke branch `main` otomatis memicu build dan deployment production baru (Git-driven CI/CD).

## Deskripsi & Fitur Utama

**DevPortfolio.ui** adalah aplikasi web portofolio responsif yang menampilkan profil karya dan eksplorasi library UI modern:

- **Hero Section Interaktif** dengan efek sorotan cahaya `Spotlight` (SVG blur + `animate-pulse`), statistik ringkas, dan tombol CTA ke bagian proyek serta kontak.
- **Grid Proyek Unggulan** berisi 6 kartu proyek dengan animasi masuk *fade-up* bertahap dan efek hover melayang menggunakan **Motion**.
- **Halaman Detail Proyek Dinamis (`/proyek/[slug]`)** yang di-generate secara statis dari sumber data tunggal (`src/lib/projects.ts`), lengkap dengan metadata dinamis, ringkasan, tahun/peran/status, latar belakang, daftar fitur, pembelajaran, serta navigasi *Proyek sebelumnya / berikutnya*.
- **Bagian Library / Keahlian** yang merangkum pengelompokan teknologi antarmuka, animasi/ikon, dan framework.
- **Navbar Responsif & Menu Mobile** (`SiteHeader`) dengan navigasi anchor halus (`scroll-smooth`), tombol profil GitHub, serta tombol menu hamburger untuk layar kecil.
- **Bagian Kontak (`mailto:`)** dan **Halaman 404 Kustom (`not-found.tsx`)** untuk menangani URL atau slug proyek yang tidak ditemukan.
- **Konfigurasi Environment Variable** untuk identitas aplikasi (`NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_GITHUB_USERNAME`, `NEXT_PUBLIC_CONTACT_EMAIL`) dengan nilai fallback aman.

## Tech Stack

| Kategori | Teknologi / Library | Versi | Peran |
| --- | --- | --- | --- |
| Framework | [Next.js](https://nextjs.org/) (App Router, Turbopack) | `16.5.1` | Routing, rendering statis/partial prerender, optimasi build |
| UI Runtime | React & React DOM | `19.3.1` | Library antarmuka berbasis komponen |
| Bahasa | TypeScript | `^5` | Keamanan tipe statis |
| Styling | Tailwind CSS | `4.3.3` | Utility-first CSS & theming |
| Komponen UI | shadcn/ui + `@base-ui/react` + `class-variance-authority` | `^4.24.1` / `^1.9.0` / `^0.7.1` | Komponen aksesibel `Button`, `Card`, `Badge` |
| Efek Visual | Aceternity UI (style) & Magic UI (referensi) | — | Komponen `Spotlight` & `AnimatedCard`, gaya landing page modern |
| Animasi | Motion (`motion/react`) & `tw-animate-css` | `^15.0.2` / `^1.4.0` | Animasi masuk (*fade-up*) & efek hover kartu |
| Ikon | Lucide React | `^1.91.0` | Ikon vektor ringan (`Code2`, `Cpu`, `Layers`, `FolderGit2`, `Sparkles`, dll.) |
| Linting | ESLint & `eslint-config-next` | `^10` / `16.5.1` | Pemeriksaan kualitas dan standar kode |
| Deployment | Vercel | — | Hosting production & CI/CD otomatis dari GitHub |

## Struktur Direktori

```text
web-modern-ui/
├── public/                        # Aset statis bawaan (SVG)
├── src/
│   ├── app/
│   │   ├── globals.css            # Konfigurasi tema Tailwind CSS v4 + shadcn
│   │   ├── layout.tsx             # Root layout, metadata, dan font Geist
│   │   ├── not-found.tsx          # Halaman 404 kustom
│   │   ├── page.tsx               # Halaman utama (Hero, Proyek, Keahlian, Kontak, Footer)
│   │   └── proyek/[slug]/
│   │       └── page.tsx           # Halaman detail proyek statis/dinamis
│   ├── components/
│   │   ├── site-header.tsx        # Navbar responsif + menu mobile
│   │   ├── aceternity/
│   │   │   ├── AnimatedCard.tsx   # Pembungkus animasi Motion (fade-up & hover)
│   │   │   └── Spotlight.tsx      # Efek sorotan cahaya SVG di hero
│   │   └── ui/                    # Komponen shadcn/ui (badge, button, card)
│   └── lib/
│       ├── projects.ts            # Data proyek (dipakai halaman utama & detail)
│       ├── site.ts                # Identitas aplikasi dari environment variable
│       └── utils.ts               # Helper class name `cn`
├── .env.example                   # Contoh konfigurasi environment variable
├── components.json                # Konfigurasi shadcn/ui
├── next.config.ts                 # Konfigurasi Next.js (Turbopack, cacheComponents)
├── package.json                   # Dependensi & skrip npm
├── TESTING.md                     # Laporan Black-Box Testing
└── README.md                      # Dokumentasi proyek
```

## Panduan Instalasi Lokal (Langkah demi Langkah)

### Prasyarat

Pastikan perangkat Anda sudah terpasang:

- **Node.js** versi LTS (disarankan v20 atau lebih baru)
- **npm** (biasanya ikut terpasang bersama Node.js)
- **Git**

### 1. Clone Repositori

```bash
git clone https://github.com/sapaat06/web-modern-ui.git
cd web-modern-ui
```

### 2. Instal Dependensi

```bash
npm install
```

### 3. Konfigurasi Environment Variable

Salin berkas `.env.example` menjadi `.env.local`:

- **macOS / Linux / Git Bash:**
  ```bash
  cp .env.example .env.local
  ```
- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env.local
  ```

Sesuaikan nilai di dalam `.env.local` bila diperlukan:

```env
NEXT_PUBLIC_APP_NAME=DevPortfolio.ui
NEXT_PUBLIC_GITHUB_USERNAME=sapaat06
NEXT_PUBLIC_CONTACT_EMAIL=2406080@itg.ac.id
```

> **Catatan keamanan:** Variabel berawalan `NEXT_PUBLIC_` bersifat publik (dapat terbaca di browser). Jangan simpan API key rahasia atau kredensial privat pada variabel tersebut. Berkas `.env*` sudah masuk `.gitignore` agar tidak terunggah ke GitHub. Jika environment variable tidak diisi, aplikasi akan tetap berjalan menggunakan nilai default di `src/lib/site.ts`.

### 4. Jalankan Server Pengembangan (Development)

```bash
npm run dev
```

Buka browser dan akses <http://localhost:3000>.

### 5. Build & Jalankan Mode Production (Opsional)

Untuk menguji hasil build production seperti di Vercel:

```bash
npm run build
npm run start
```

### 6. Pemeriksaan Kode & Pengujian

```bash
npx tsc --noEmit   # Cek tipe TypeScript
npm run lint       # Jalankan ESLint
```

Hasil pengujian fungsional lengkap (skenario positif & negatif) tersedia di [TESTING.md](./TESTING.md).

## Langkah Pembuatan Proyek (Referensi Modul)

```bash
npx create-next-app@latest web-modern-ui
npx shadcn@latest init -t next
npx shadcn@latest add button card badge
npm install motion lucide-react
```
