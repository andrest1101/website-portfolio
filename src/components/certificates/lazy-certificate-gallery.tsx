"use client";

import { lazy, Suspense } from "react";

import type { Certificate } from "@/types/content";

const CertificateGallery = lazy(() =>
  import("@/components/certificates/certificate-gallery").then((mod) => ({
    default: mod.CertificateGallery,
  })),
);

type LazyCertificateGalleryProps = {
  certificates: readonly Certificate[];
  limit?: number;
  className?: string;
};

/**
 * Defers the gallery and its dialog lightbox until certificates actually
 * exist, keeping the dialog primitive out of the initial bundle on pages that
 * only render the empty state.
 */
export function LazyCertificateGallery({
  certificates,
  limit,
  className,
}: LazyCertificateGalleryProps) {
  return (
    <Suspense fallback={null}>
      <CertificateGallery certificates={certificates} limit={limit} className={className} />
    </Suspense>
  );
}
