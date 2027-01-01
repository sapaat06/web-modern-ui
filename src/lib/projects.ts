// File: src/lib/projects.ts
// Sumber data tunggal untuk kartu proyek di halaman utama dan halaman detail /proyek/[slug].
import { Code2, Cpu, Database, Layers, MapPin, Rocket, type LucideIcon } from "lucide-react";

export type Project = {
  slug: string;
  title: string;
  desc: string;
  tech: string[];
  icon: LucideIcon;
  year: string;
  role: string;
  status: string;
  summary: string;
  background: string;
  features: string[];
  learnings: string;
};

export const projects: Project[] = [
  {
    slug: "sistem-informasi-akademik",
    title: "Sistem Informasi Akademik",
    desc: "Aplikasi pengelolaan data mahasiswa dan jadwal kuliah berbasis Next.js 16 & MySQL.",
    tech: ["Next.js 16", "Prisma", "MySQL"],
    icon: Layers,
    year: "2026",
    role: "Full-stack Developer",
    status: "Selesai",
    summary:
      "Aplikasi web untuk mengelola data mahasiswa, mata kuliah, dan jadwal kuliah dalam satu dasbor yang dipakai oleh bagian akademik.",
    background:
      "Pencatatan jadwal kuliah dan data mahasiswa masih dilakukan lewat banyak berkas spreadsheet terpisah, sehingga rawan data ganda dan sulit dicari. Aplikasi ini menyatukan semuanya ke satu basis data relasional dengan validasi di sisi server.",
    features: [
      "CRUD mahasiswa, dosen, mata kuliah, dan kelas",
      "Jadwal kuliah per semester dengan tampilan tabel dan filter",
      "Pencarian cepat berdasarkan NIM, nama, atau kode mata kuliah",
      "Validasi input di server dengan skema TypeScript",
      "Hak akses berbeda untuk admin dan operator akademik",
    ],
    learnings:
      "Latihan pertama memakai Prisma untuk relasi antar tabel dan memisahkan logika data dari komponen tampilan.",
  },
  {
    slug: "ai-code-review-assistant",
    title: "AI Code Review Assistant",
    desc: "Otomatisasi peninjauan pull request GitHub menggunakan model bahasa modern.",
    tech: ["TypeScript", "Tailwind", "API"],
    icon: Cpu,
    year: "2026",
    role: "Frontend & Integrasi API",
    status: "Prototipe",
    summary:
      "Alat bantu yang merangkum perubahan pada sebuah pull request dan memberi catatan otomatis tentang potensi bug, kode berulang, serta penamaan yang kurang jelas.",
    background:
      "Review kode manual memakan waktu, terutama pada pull request besar. Prototipe ini mengambil diff dari GitHub lalu mengirimkannya ke model bahasa dan menampilkan hasilnya sebagai komentar terstruktur.",
    features: [
      "Menampilkan daftar pull request dari repositori yang dipilih",
      "Ringkasan perubahan per berkas dalam bahasa manusia",
      "Daftar saran perbaikan dengan tingkat prioritas",
      "Penanganan galat saat API lambat atau kuota habis",
      "Tampilan hasil yang bisa disalin ke komentar review",
    ],
    learnings:
      "Belajar mengelola status loading, galat, dan pembatalan permintaan (abort controller) saat memanggil API dari antarmuka.",
  },
  {
    slug: "portal-umkm-katalog-digital",
    title: "Portal UMKM & Katalog Digital",
    desc: "Website etalase produk lokal responsif dengan desain antarmuka modern.",
    tech: ["shadcn/ui", "Motion", "Lucide"],
    icon: Code2,
    year: "2025",
    role: "UI Developer",
    status: "Selesai",
    summary:
      "Etalase digital untuk pelaku UMKM daerah agar produknya bisa dilihat calon pembeli tanpa harus bergantung pada media sosial.",
    background:
      "Banyak UMKM hanya berjualan lewat unggahan media sosial yang cepat tenggelam. Portal ini memberi satu halaman katalog yang rapi, mudah dibagikan, dan bisa dibuka dari ponsel.",
    features: [
      "Kartu produk dengan foto, harga, dan deskripsi singkat",
      "Filter kategori dan pencarian nama produk",
      "Tombol pesan langsung ke WhatsApp penjual",
      "Tata letak responsif dari 375 px sampai desktop",
      "Animasi hover halus yang tidak mengganggu pembacaan",
    ],
    learnings:
      "Melatih penyusunan komponen shadcn/ui yang konsisten dan memakai Motion untuk animasi yang tetap ringan.",
  },
  {
    slug: "katalog-wisata-kuliner-daerah",
    title: "Katalog Wisata & Kuliner Daerah",
    desc: "Katalog destinasi dan kuliner lokal dengan pencarian, filter kategori, dan kartu interaktif.",
    tech: ["Next.js 16", "shadcn/ui", "Tailwind"],
    icon: MapPin,
    year: "2025",
    role: "Frontend Developer",
    status: "Selesai",
    summary:
      "Katalog yang menampilkan destinasi wisata dan kuliner khas daerah lengkap dengan peta lokasi sederhana dan estimasi biaya.",
    background:
      "Informasi wisata daerah tersebar di berbagai unggahan dan blog pribadi. Katalog ini mengumpulkannya dalam satu tempat dengan struktur data yang seragam sehingga mudah dibandingkan.",
    features: [
      "Pencarian destinasi berdasarkan nama dan wilayah",
      "Filter kategori: alam, budaya, kuliner, dan keluarga",
      "Kartu interaktif dengan galeri gambar dan tag",
      "Halaman detail berisi jam buka, kisaran harga, dan tips",
      "Metadata halaman dinamis untuk kebutuhan berbagi tautan",
    ],
    learnings:
      "Memahami routing dinamis App Router dan cara membuat metadata berbeda untuk setiap halaman detail.",
  },
  {
    slug: "dashboard-data-praktikum",
    title: "Dashboard Data Praktikum",
    desc: "Panel ringkasan nilai dan progres praktikum dengan tabel, badge status, dan grafik sederhana.",
    tech: ["TypeScript", "Card", "Badge"],
    icon: Database,
    year: "2025",
    role: "Frontend Developer",
    status: "Selesai",
    summary:
      "Dasbor untuk asisten praktikum dalam memantau nilai, kehadiran, dan status pengumpulan tugas mahasiswa per modul.",
    background:
      "Rekap nilai praktikum biasa dibuat manual di spreadsheet setiap pekan. Dasbor ini membaca data yang sama dan menyajikannya sebagai ringkasan yang langsung terbaca.",
    features: [
      "Ringkasan jumlah mahasiswa, rata-rata nilai, dan tingkat kelulusan",
      "Tabel nilai dengan pengurutan per kolom",
      "Badge status: lulus, belum lengkap, dan remedial",
      "Grafik batang sederhana untuk sebaran nilai",
      "Tampilan kosong (empty state) saat data belum tersedia",
    ],
    learnings:
      "Melatih penggunaan tipe data yang ketat untuk baris tabel dan penanganan kondisi data kosong.",
  },
  {
    slug: "landing-page-produk-digital",
    title: "Landing Page Produk Digital",
    desc: "Halaman promosi produk dengan hero spotlight, tombol ajakan, dan animasi saat kartu di-hover.",
    tech: ["Aceternity", "Motion", "Lucide"],
    icon: Rocket,
    year: "2026",
    role: "Frontend Developer",
    status: "Selesai",
    summary:
      "Halaman promosi satu layar untuk produk digital, menonjolkan manfaat utama dan satu tombol ajakan yang jelas.",
    background:
      "Produk digital butuh halaman yang menjelaskan nilai jualnya dalam hitungan detik. Halaman ini menyusun urutan hero, manfaat, bukti sosial, dan ajakan bertindak tanpa distraksi.",
    features: [
      "Hero dengan efek spotlight dan judul gradien",
      "Bagian manfaat berbentuk kartu dengan animasi masuk",
      "Animasi hover kartu memakai Motion",
      "Tombol ajakan yang langsung bergulir ke bagian formulir",
      "Ikon Lucide yang ringan di seluruh halaman",
    ],
    learnings:
      "Belajar menyusun hierarki visual yang mengarahkan perhatian ke satu aksi utama.",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
