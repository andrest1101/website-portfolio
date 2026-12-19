"use client";

import { ArrowUpRight, FileText, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { lazy, Suspense, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import type { Locale } from "@/i18n/routing";
import { formatCertificateDate, getSafeExternalUrl } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Certificate } from "@/types/content";

const CertificateLightbox = lazy(() =>
  import("./certificate-lightbox").then((mod) => ({ default: mod.CertificateLightbox })),
);

type CertificateGalleryProps = {
  certificates: readonly Certificate[];
  /** Show at most this many previews; the gallery dialog only navigates the shown set. */
  limit?: number;
  className?: string;
};

/**
 * Shared certificate gallery and accessible lightbox used on both the homepage
 * and the /certificates page. Escape, focus trapping, and focus return are
 * handled by the Radix Dialog primitive; arrow keys move between certificates.
 */
export function CertificateGallery({ certificates, limit, className }: CertificateGalleryProps) {
  const t = useTranslations("CertificateGallery");
  const locale = useLocale() as Locale;
  const visible = limit !== undefined ? certificates.slice(0, limit) : certificates;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (visible.length === 0) {
    return null;
  }

  function openAt(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
    setLightboxLoaded(true);
    setOpen(true);
  }

  function prefetchLightbox() {
    void import("./certificate-lightbox");
  }

  return (
    <>
      <ul className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className)}>
        {visible.map((certificate, index) => {
          const certificateCredential = getSafeExternalUrl(certificate.credentialUrl);

          return (
            <li key={certificate.id} className="h-full">
              <article
                data-tilt=""
                data-tilt-strength="2.4"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-accent/40"
              >
                <button
                  type="button"
                  onClick={(event) => openAt(index, event.currentTarget)}
                  onPointerEnter={prefetchLightbox}
                  onFocus={prefetchLightbox}
                  aria-label={t("openPreviewLabel", { title: certificate.title })}
                  className="sheen relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border-b border-border bg-surface-2 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus"
                >
                  {certificate.image ? (
                    <Image
                      src={certificate.image.src}
                      alt={certificate.image.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-fg-muted"
                    >
                      <FileText className="size-8" strokeWidth={1.5} />
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                        {t("previewUnavailable")}
                      </span>
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border border-border bg-surface/90 text-fg transition-transform duration-300 group-hover:scale-110"
                  >
                    <ZoomIn className="size-4" strokeWidth={1.9} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-border bg-bg/90 px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.08em] text-fg uppercase opacity-0 backdrop-blur transition-[opacity,transform] duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {t("openPreview")}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Badge variant="outline" className="tracking-[0.02em] normal-case">
                      {certificate.category}
                    </Badge>
                    <span className="font-mono text-[0.6875rem] tracking-[0.1em] text-fg-muted uppercase">
                      {formatCertificateDate(certificate.issueDate, locale)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg leading-snug font-semibold tracking-[-0.015em] text-fg">
                    {certificate.title}
                  </h3>
                  <p className="mt-1 text-sm text-fg-muted">{certificate.issuer}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-4 pt-4">
                    <button
                      type="button"
                      onClick={(event) => openAt(index, event.currentTarget)}
                      onPointerEnter={prefetchLightbox}
                      onFocus={prefetchLightbox}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg transition-colors duration-200 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      <ZoomIn aria-hidden="true" className="size-4" strokeWidth={1.9} />
                      {t("viewCertificate")}
                    </button>
                    {certificateCredential ? (
                      <a
                        href={certificateCredential}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg-muted transition-colors duration-200 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        {t("verifyCredential")}
                        <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.9} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {lightboxLoaded ? (
        <Suspense fallback={null}>
          <CertificateLightbox
            certificates={visible}
            index={activeIndex}
            open={open}
            onOpenChange={setOpen}
            onIndexChange={setActiveIndex}
            onReturnFocus={() => triggerRef.current?.focus()}
          />
        </Suspense>
      ) : null}
    </>
  );
}
