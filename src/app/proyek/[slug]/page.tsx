// File: src/app/proyek/[slug]/page.tsx
// Halaman detail proyek — tujuan tombol "Detail Proyek" pada kartu di halaman utama.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mail,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SiteHeader } from "@/components/site-header";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { getProjectBySlug, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type PageParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: `Proyek tidak ditemukan — ${site.name}` };
  }

  return {
    title: `${project.title} — ${site.name}`,
    description: project.desc,
  };
}

export default async function ProjectDetailPage({ params }: PageParams) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const IconComponent = project.icon;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-blue-500/30">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#38bdf8" />
      <SiteHeader onHomePage={false} />

      <main className="relative z-10 max-w-3xl mx-auto px-6 py-16 space-y-10">
        <Link
          href="/#proyek"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-sky-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke daftar proyek
        </Link>

        <header className="space-y-4">
          <div className="w-12 h-12 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
            <IconComponent className="w-6 h-6 text-sky-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            {project.title}
          </h1>
          <p className="text-slate-400 leading-relaxed">{project.summary}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-slate-700 text-slate-300 text-xs"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Calendar, label: "Tahun", value: project.year },
            { icon: User, label: "Peran", value: project.role },
            { icon: CheckCircle2, label: "Status", value: project.status },
          ].map(({ icon: MetaIcon, label, value }) => (
            <Card key={label} className="bg-slate-900/70 border-slate-800 text-slate-100">
              <CardContent className="flex items-start gap-3">
                <MetaIcon className="w-4 h-4 text-sky-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm text-slate-100">{value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-100">Latar Belakang</h2>
          <p className="text-slate-400 leading-relaxed">{project.background}</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-100">Fitur Utama</h2>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-slate-300 text-sm">
                <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-100">Yang Dipelajari</h2>
          <p className="text-slate-400 leading-relaxed">{project.learnings}</p>
        </section>

        <Card className="bg-slate-900/70 border-slate-800 text-slate-100">
          <CardHeader>
            <CardTitle className="text-lg">Tertarik dengan proyek seperti ini?</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
              nativeButton={false}
              render={<a href={`mailto:${site.email}`} />}
            >
              <Mail className="w-4 h-4 mr-2" />
              Kirim Email
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
              nativeButton={false}
              render={<a href={site.githubUrl} target="_blank" rel="noreferrer" />}
            >
              Lihat Profil GitHub
            </Button>
          </CardContent>
        </Card>

        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
          <Link
            href={`/proyek/${prev.slug}`}
            className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4 hover:border-sky-500/50 transition-colors"
          >
            <span className="flex items-center gap-2 text-xs text-slate-500">
              <ArrowLeft className="w-3.5 h-3.5" />
              Proyek sebelumnya
            </span>
            <p className="mt-1 text-sm text-slate-200 group-hover:text-sky-300 transition-colors">
              {prev.title}
            </p>
          </Link>
          <Link
            href={`/proyek/${next.slug}`}
            className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4 hover:border-sky-500/50 transition-colors sm:text-right"
          >
            <span className="flex items-center gap-2 text-xs text-slate-500 sm:justify-end">
              Proyek berikutnya
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <p className="mt-1 text-sm text-slate-200 group-hover:text-sky-300 transition-colors">
              {next.title}
            </p>
          </Link>
        </nav>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 py-6">
        <p className="text-center text-xs text-slate-500 px-6">
          {site.name} — Modul 9 Praktikum Pemrograman Web • Next.js 16 + Tailwind CSS +
          shadcn/ui
        </p>
      </footer>
    </div>
  );
}
