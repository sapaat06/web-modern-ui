// File: src/lib/site.ts
// Identitas pemilik portofolio dibaca dari environment variable (Modul 10).
// Nilai NEXT_PUBLIC_* di-inline saat build, jadi aman dipakai di Server maupun Client Component.
const githubUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME?.trim();
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

export const site = {
  name: process.env.NEXT_PUBLIC_APP_NAME?.trim() || "DevPortfolio.ui",
  githubUsername: githubUsername || "sapaat06",
  githubUrl: `https://github.com/${githubUsername || "sapaat06"}`,
  email: contactEmail || "2406080@itg.ac.id",
};
