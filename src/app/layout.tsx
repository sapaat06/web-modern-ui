import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Nama aplikasi dibaca dari environment variable (Modul 10: Environment Variables
// di Vercel). Jika kosong, memakai nilai default — lihat .env.example.
const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "DevPortfolio.ui";

export const metadata: Metadata = {
  title: `${appName} — Modul 9 Next.js UI Modern`,
  description:
    "Web portofolio modern dengan Next.js 16, shadcn/ui, Aceternity Spotlight, Motion, dan Lucide React.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
