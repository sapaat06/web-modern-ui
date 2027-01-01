// File: src/app/page.tsx
// Halaman utama (Langkah 2.4 modul) — dikembangkan menjadi Web Portofolio Pribadi
// untuk Tugas Terstruktur Bab 3: shadcn/ui + Aceternity (Spotlight & AnimatedCard)
// + Lucide React + Motion, di atas Next.js 16 & Tailwind CSS.
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import Link from "next/link";
import { Code2, ExternalLink, Mail, Smartphone, Sparkles } from "lucide-react";

const skillGroups = [
  {
    title: "UI Library",
    desc: "Komponen aksesibel & konsisten untuk fondasi antarmuka aplikasi.",
    items: ["shadcn/ui", "Radix / Base UI", "Aceternity UI", "Magic UI"],
    icon: Sparkles,
  },
  {
    title: "Animasi & Ikon",
    desc: "Transisi halus, efek hover, dan ikon vektor yang ringan.",
    items: ["Motion", "Lucide React", "Tailwind CSS", "tw-animate-css"],
    icon: Smartphone,
  },
  {
    title: "Framework & Bahasa",
    desc: "Kerangka kerja modern dengan keamanan tipe di seluruh proyek.",
    items: ["Next.js 16", "React 19", "TypeScript", "App Router"],
    icon: Code2,
  },
];

const stats = [
  { value: "6+", label: "Proyek praktikum" },
  { value: "5", label: "Library UI dipakai" },
  { value: "100%", label: "TypeScript" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-blue-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#38bdf8" />

      {/* Navbar */}
      <SiteHeader />

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-24">
        {/* Hero Section */}
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <Badge
            variant="outline"
            className="border-sky-500/30 bg-sky-500/10 text-sky-300 px-3 py-1"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Next.js 16 • shadcn/ui • Aceternity • Motion • Lucide
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Membangun Antarmuka Web Modern &amp; Interaktif
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Eksplorasi kombinasi komponen aksesibel dari shadcn/ui dengan efek visual dan
            animasi halus ala Aceternity UI di atas kerangka kerja Next.js 16.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button
              className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
              render={<a href="#proyek" />}
            >
              Lihat Karya Proyek
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
              render={<a href="#kontak" />}
            >
              Hubungi Saya
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 pt-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-slate-100">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Grid Proyek Unggulan */}
        <section id="proyek" className="space-y-6 scroll-mt-24">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-100">Proyek Unggulan</h2>
            <span className="text-xs text-slate-400">
              Hover kartu untuk melihat efek Motion
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
                  <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col justify-between hover:border-sky-500/50 transition-colors">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-3">
                        <IconComponent className="w-5 h-5 text-sky-400" />
                      </div>
                      <CardTitle className="text-lg">
                        <Link
                          href={`/proyek/${item.slug}`}
                          className="hover:text-sky-300 transition-colors"
                        >
                          {item.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="text-slate-400 text-sm">
                        {item.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <Badge
                            key={t}
                            variant="outline"
                            className="border-slate-700 text-slate-300 text-xs"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-between text-sky-400 hover:text-sky-300 hover:bg-slate-800/60"
                        nativeButton={false}
                        render={<Link href={`/proyek/${item.slug}`} />}
                      >
                        Detail Proyek
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Keahlian / Library yang Dipakai */}
        <section id="keahlian" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-100">Library yang Dipakai</h2>
            <p className="text-sm text-slate-400">
              Fondasi shadcn/ui, efek visual Aceternity &amp; Magic UI, ikon Lucide, dan
              animasi Motion.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillGroups.map((group, idx) => {
              const IconComponent = group.icon;
              return (
                <AnimatedCard key={group.title} delay={idx * 0.1}>
                  <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full hover:border-sky-500/50 transition-colors">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-3">
                        <IconComponent className="w-5 h-5 text-sky-400" />
                      </div>
                      <CardTitle>{group.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-sm">
                        {group.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((t) => (
                          <Badge
                            key={t}
                            variant="outline"
                            className="border-slate-700 text-slate-300 text-xs"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Kontak */}
        <section id="kontak" className="scroll-mt-24">
          <Card className="bg-slate-900/70 border-slate-800 text-slate-100 text-center">
            <CardHeader className="items-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-sky-400" />
              </div>
              <CardTitle className="text-2xl">Mari Berkolaborasi</CardTitle>
              <CardDescription className="text-slate-400 max-w-md mx-auto">
                Punya ide proyek landing page, portofolio, atau katalog digital? Kirim pesan
                dan kita bangun dengan antarmuka modern bersama.
              </CardDescription>
            </CardHeader>
            <CardFooter className="justify-center border-t-0 bg-transparent">
              <Button
                className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                nativeButton={false}
                render={<a href={`mailto:${site.email}`} />}
              >
                <Mail className="w-4 h-4 mr-2" />
                {site.email}
              </Button>
            </CardFooter>
          </Card>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 py-6">
        <p className="text-center text-xs text-slate-500 px-6">
          DevPortfolio.ui — Modul 9 Praktikum Pemrograman Web • Next.js 16 + Tailwind CSS +
          shadcn/ui
        </p>
      </footer>
    </div>
  );
}
