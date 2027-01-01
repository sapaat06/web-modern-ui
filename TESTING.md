# Laporan Black-Box Testing — web-modern-ui (DevPortfolio.ui)

Dokumen ini berisi hasil pengujian **Black-Box Testing** terhadap seluruh fitur utama aplikasi web portofolio **DevPortfolio.ui** (`web-modern-ui`), mencakup skenario **positif** dan **negatif**.

## 1. Informasi & Lingkungan Pengujian

| Keterangan | Detail |
| --- | --- |
| Nama Aplikasi | DevPortfolio.ui (`web-modern-ui`) |
| Stack Utama | Next.js `16.5.1` (Turbopack, App Router), React `19.3.1`, TypeScript `^5`, Tailwind CSS `4.3.3` |
| Tanggal Pengujian | 1 Januari 2027 |
| Metode Uji | Black-Box Testing (verifikasi build production, lint, type-check, pengujian HTTP/HTML lokal via `next start`, serta inspeksi perilaku UI dari kode sumber) |
| Build Production | `npm run build` → sukses (exit code `0`, 11 output halaman statis/prerender) |
| Lint & Type-Check | `npm run lint` → exit code `0`; `npx tsc --noEmit` → exit code `0` |
| Live Deployment | <https://web-modern-ui-gamma.vercel.app> |
| Repositori GitHub | <https://github.com/sapaat06/web-modern-ui> |

## 2. Tabel Laporan Pengujian Black-Box

| ID | Fitur / Modul | Jenis Uji | Skenario Pengujian | Data Masukan / Kondisi | Hasil yang Diharapkan | Hasil Aktual | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Halaman Utama (`/`) | Positif | Membuka halaman beranda aplikasi | `GET /` pada server lokal (`next start`) | Halaman merespons HTTP `200`, menampilkan hero, statistik, 6 kartu proyek, 3 grup keahlian, bagian kontak, dan footer | `GET /` menghasilkan HTTP `200`; seluruh section utama (`#proyek`, `#keahlian`, `#kontak`), 6 proyek, dan footer ter-render | **Pass** |
| TC-02 | Navigasi Navbar & Anchor Hero | Positif | Menggunakan tautan navigasi desktop (`Proyek`, `Keahlian`, `Kontak`) dan tombol CTA hero (`Lihat Karya Proyek`, `Hubungi Saya`) | Klik tautan/anchor di halaman utama | Tautan mengarah ke `#proyek`, `#keahlian`, dan `#kontak` dengan scroll halus (`scroll-smooth` dan `scroll-mt-24`) | Ketiga target section (`id="proyek"`, `id="keahlian"`, `id="kontak"`) terverifikasi ada di HTML halaman utama dan konfigurasi anchor di `site-header.tsx` serta `page.tsx` sesuai | **Pass** |
| TC-03 | Menu Navigasi Mobile & Responsivitas | Positif | Menguji tombol menu mobile dan tata letak pada layar sempit (`< 768 px`) | Viewport `< 768 px`, toggle tombol menu navigasi | Grid berubah menjadi 1 kolom, navigasi desktop disembunyikan, tombol hamburger membuka/menutup `#menu-mobile` | Elemen kontrol `menu-mobile` (`aria-controls`, `aria-expanded`) ter-render di HTML; kelas responsif `grid-cols-1 md:grid-cols-3`, `hidden md:flex`, dan toggle state `open` pada `site-header.tsx` sesuai *(uji visual 375 px disarankan manual di browser)* | **Pass** |
| TC-04 | Tautan Eksternal Profil GitHub | Positif | Memeriksa tombol `GitHub Profil` di navbar (dan tombol `Lihat Profil GitHub` di halaman detail) | Klik tombol `GitHub Profil` | Membuka profil GitHub pemilik (`https://github.com/sapaat06`) di tab baru dengan atribut keamanan `rel="noreferrer"` | HTML menampilkan `href="https://github.com/sapaat06"`, `target="_blank"`, dan `rel="noreferrer"` | **Pass** |
| TC-05 | Halaman Detail Proyek (`/proyek/[slug]`) | Positif | Membuka halaman detail untuk seluruh proyek yang tersedia dari kartu proyek | `GET /proyek/<slug>` untuk 6 slug valid (`sistem-informasi-akademik`, `ai-code-review-assistant`, `portal-umkm-katalog-digital`, `katalog-wisata-kuliner-daerah`, `dashboard-data-praktikum`, `landing-page-produk-digital`) | Setiap slug menghasilkan HTTP `200`, metadata dinamis, ringkasan, metadata (tahun/peran/status), latar belakang, fitur utama, pembelajaran, serta tautan `Proyek sebelumnya` & `Proyek berikutnya` | Seluruh 6 slug merespons HTTP `200` dan menampilkan navigasi `Proyek sebelumnya` serta `Proyek berikutnya` | **Pass** |
| TC-06 | Tombol Kontak Email (`mailto:`) | Positif | Mengklik tombol email di bagian `#kontak` maupun di halaman detail proyek | Klik tautan email kontak | Membuka klien email dengan tujuan alamat email pemilik (`2406080@itg.ac.id`) | Atribut `href="mailto:2406080@itg.ac.id"` terverifikasi ada di HTML halaman utama dan `proyek/[slug]/page.tsx` | **Pass** |
| TC-07 | Efek Spotlight & Animasi Kartu (Motion) | Positif | Memuat halaman hero dan mengarahkan kursor ke kartu proyek/keahlian | Render komponen `Spotlight` dan `AnimatedCard` | Efek sorotan cahaya SVG tampil di hero; kartu muncul *fade-up* bertahap (`delay` `0,1 s` per kartu) dan terangkat saat di-hover (`y: -6`) | Komponen `Spotlight` (`animate-pulse`) dan `AnimatedCard` (`initial`, `animate`, `whileHover={{ y: -6 }}`) terpasang di `page.tsx` dan lolos build tanpa error *(animasi visual disarankan dicek manual di browser)* | **Pass** |
| TC-08 | Kualitas Kode & Production Build | Positif | Menjalankan type-check, ESLint, dan build production | `npx tsc --noEmit`, `npm run lint`, `npm run build` | Seluruh perintah selesai tanpa error (exit code `0`) | `tsc`: exit `0`; `eslint`: exit `0`; `next build`: exit `0`, 11 output halaman statis/prerender berhasil dibuat | **Pass** |
| TC-09 | Slug Proyek Tidak Valid | Negatif | Mengakses halaman detail proyek dengan slug yang tidak ada di `src/lib/projects.ts` | `GET /proyek/tidak-ada-slug-uji` | Aplikasi tidak crash, memanggil `notFound()`, menampilkan halaman 404 kustom dan tombol kembali ke `/#proyek` | Memicu `NEXT_HTTP_ERROR_FALLBACK;404`, menampilkan teks `"Halaman tidak ditemukan"`, title `"Proyek tidak ditemukan — DevPortfolio.ui"`, dan tautan `"Kembali ke Proyek"` (`/#proyek`). *(Catatan: karena `partialPrefetching` / `cacheComponents` aktif, respons streaming pada uji pertama sempat diawali HTTP `200` sebelum error fallback `404`)* | **Pass** |
| TC-10 | URL / Route Tidak Terdaftar | Negatif | Mengakses path acak yang tidak terdaftar pada aplikasi | `GET /halaman-random-404` | Server mengembalikan status HTTP `404` dan merender halaman `not-found.tsx` kustom | Server mengembalikan HTTP `404` dengan konten `"404"`, `"Halaman tidak ditemukan"`, dan tombol `"Kembali ke Proyek"` | **Pass** |
| TC-11 | Environment Variable Kosong / Tidak Disetel | Negatif | Menjalankan aplikasi saat `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_GITHUB_USERNAME`, atau `NEXT_PUBLIC_CONTACT_EMAIL` kosong/tidak di-set | Variabel environment bernilai kosong (`undefined` / `""`) | Aplikasi tetap berjalan normal tanpa error runtime dan memakai nilai fallback | `src/lib/site.ts` dan `src/app/layout.tsx` menerapkan operator fallback (`||` / `??`) ke `DevPortfolio.ui`, `sapaat06`, dan `2406080@itg.ac.id` *(diverifikasi via inspeksi kode)* | **Pass** |
| TC-12 | Sinkronisasi Deployment Live Vercel | Negatif | Membandingkan fitur pada kode lokal dengan hasil live di Vercel | `GET https://web-modern-ui-gamma.vercel.app` | Versi live memuat build terbaru (tautan `/proyek/[slug]`, profil `sapaat06`, dan email `2406080@itg.ac.id`) | URL live aktif (HTTP `200`), tetapi masih menjalankan commit `f7575e2` (email lama `halo@devportfolio.ui`, belum memuat perubahan lokal `/proyek/[slug]` & `https://github.com/sapaat06`) | **Pending Deploy** |

## 3. Ringkasan Hasil Pengujian

- **Total test case:** 12 skenario (**8 Positif**, **4 Negatif**)
- **Pass:** 11 skenario (`TC-01` s.d. `TC-11`)
- **Pending Deploy / Tindak Lanjut:** 1 skenario (`TC-12`) — perubahan fitur terbaru di lokal perlu di-*commit* dan di-*push* ke branch `main` agar CI/CD Vercel otomatis men-deploy versi terbaru ke <https://web-modern-ui-gamma.vercel.app>.
- **Catatan tambahan:** Pengujian visual di browser (gulir halus, klik menu mobile di lebar `375 px`, animasi hover Motion, serta tidak adanya error di DevTools Console) disarankan dilakukan kembali setelah deployment terbaru aktif.
