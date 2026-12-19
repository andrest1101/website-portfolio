import type { Metadata } from "next";
import Link from "next/link";

import { motionInitScript } from "@/lib/motion";
import { themeInitScript } from "@/lib/theme";

import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found / Halaman tidak ditemukan",
  description: "The page you are looking for could not be found.",
};

/**
 * Global 404 for URLs that match no route at all. It bypasses the locale
 * layout, so it renders its own document shell and keeps both languages
 * available. The project-slug proxy also rewrites here for a real 404 status.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-svh flex-col bg-bg text-fg antialiased">
        <script
          id="preferences-init"
          dangerouslySetInnerHTML={{ __html: `${themeInitScript}${motionInitScript}` }}
        />
        <main
          id="main-content"
          className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-20 md:px-8"
        >
          <p className="eyebrow">404 / Not Found</p>
          <h1 className="type-hero mt-5 max-w-3xl text-[clamp(2.25rem,7vw,4.5rem)]">
            This page could not be found.
          </h1>
          <p lang="id" className="type-lead measure mt-3">
            Halaman yang kamu cari tidak ditemukan.
          </p>
          <p className="type-body measure mt-5 text-fg-muted">
            The address may be incorrect, or the page may not be published yet.
            <span lang="id"> Alamatnya mungkin salah, atau halamannya belum dipublikasikan.</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-base font-medium text-accent-fg transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Back to home
            </Link>
            <Link
              lang="id"
              href="/id"
              className="inline-flex min-h-12 items-center rounded-full border border-border bg-surface px-6 text-base font-medium text-fg transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Kembali ke beranda
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
