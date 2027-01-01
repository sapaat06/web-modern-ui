// File: src/app/not-found.tsx
// Halaman 404 kustom agar slug proyek yang salah tetap punya jalan kembali.
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden">
      <SiteHeader onHomePage={false} />
      <main className="relative z-10 max-w-xl mx-auto px-6 py-24 text-center space-y-5">
        <div className="w-12 h-12 mx-auto rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
          <Compass className="w-6 h-6 text-sky-400" />
        </div>
        <p className="text-sm text-sky-300">404</p>
        <h1 className="text-2xl font-bold text-slate-100">Halaman tidak ditemukan</h1>
        <p className="text-slate-400">
          Alamat yang Anda buka tidak tersedia. Kembali ke beranda untuk melihat daftar
          proyek dan keahlian.
        </p>
        <div className="flex justify-center pt-2">
          <Button
            className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
            nativeButton={false}
            render={
              <Link href="/#proyek">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Proyek
              </Link>
            }
          />
        </div>
      </main>
    </div>
  );
}
