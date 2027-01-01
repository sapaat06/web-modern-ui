// File: src/components/site-header.tsx
// Navbar dengan menu mobile yang bisa dibuka/tutup (sebelumnya nav hanya tampil di layar md ke atas).
"use client";

import { useState } from "react";
import Link from "next/link";
import { FolderGit2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const links = [
  { hash: "proyek", label: "Proyek" },
  { hash: "keahlian", label: "Keahlian" },
  { hash: "kontak", label: "Kontak" },
];

export function SiteHeader({ onHomePage = true }: { onHomePage?: boolean }) {
  const [open, setOpen] = useState(false);

  // Di halaman utama cukup tautan hash agar browser menggulir langsung (scroll-smooth).
  // Dari halaman detail, tautan diarahkan ke halaman utama lebih dulu.
  const hrefFor = (hash: string) => (onHomePage ? `#${hash}` : `/#${hash}`);

  return (
    <header className="relative z-20 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="font-bold text-lg tracking-tight">
          DevPortfolio<span className="text-sky-400">.ui</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-400">
          {links.map((link) => (
            <Link
              key={link.hash}
              href={hrefFor(link.hash)}
              className="hover:text-slate-100 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            nativeButton={false}
            render={
              <a href={site.githubUrl} target="_blank" rel="noreferrer">
                <FolderGit2 className="w-4 h-4 mr-2" />
                GitHub Profil
              </a>
            }
          />

          <Button
            variant="ghost"
            size="icon-sm"
            className="md:hidden text-slate-300 hover:text-slate-100 hover:bg-slate-800"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          className="md:hidden border-t border-slate-800/80 bg-slate-950/95 px-6 py-4 flex flex-col gap-1 text-sm"
        >
          {links.map((link) => (
            <Link
              key={link.hash}
              href={hrefFor(link.hash)}
              onClick={() => setOpen(false)}
              className="py-2.5 text-slate-300 hover:text-sky-300 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 py-2.5 text-slate-300 hover:text-sky-300 transition-colors sm:hidden"
          >
            <FolderGit2 className="w-4 h-4" />
            GitHub Profil
          </a>
        </nav>
      )}
    </header>
  );
}
