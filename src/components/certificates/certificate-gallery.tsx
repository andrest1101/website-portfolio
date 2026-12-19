"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, FileText, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useState, type KeyboardEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatCertificateDate, getSafeExternalUrl } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Certificate } from "@/types/content";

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
  const visible = limit !== undefined ? certificates.slice(0, limit) : certificates;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  if (visible.length === 0) {
    return null;
  }

  const position = Math.min(activeIndex, visible.length - 1);
  const active = visible[position];

  if (!active) {
    return null;
  }

  const credentialUrl = getSafeExternalUrl(active.credentialUrl);

  function openAt(index: number) {
    setActiveIndex(index);
    setOpen(true);
  }

  function step(direction: 1 | -1) {
    setActiveIndex((current) => {
      const safeCurrent = Math.min(current, visible.length - 1);
      return (safeCurrent + direction + visible.length) % visible.length;
    });
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (visible.length < 2) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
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
                  onClick={() => openAt(index)}
                  aria-label={`Open preview of ${certificate.title}`}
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
                        Preview unavailable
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
                    Open preview
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Badge variant="outline" className="tracking-[0.02em] normal-case">
                      {certificate.category}
                    </Badge>
                    <span className="font-mono text-[0.6875rem] tracking-[0.1em] text-fg-muted uppercase">
                      {formatCertificateDate(certificate.issueDate)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg leading-snug font-semibold tracking-[-0.015em] text-fg">
                    {certificate.title}
                  </h3>
                  <p className="mt-1 text-sm text-fg-muted">{certificate.issuer}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => openAt(index)}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg transition-colors duration-200 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      <ZoomIn aria-hidden="true" className="size-4" strokeWidth={1.9} />
                      View certificate
                    </button>
                    {certificateCredential ? (
                      <a
                        href={certificateCredential}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg-muted transition-colors duration-200 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        Verify credential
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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton
          onKeyDown={handleDialogKeyDown}
          className="max-h-[92svh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-4xl"
        >
          <div className="border-b border-border bg-surface-2 p-4 sm:p-6">
            <div
              key={active.id}
              className="certificate-image-in relative mx-auto aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-bg"
            >
              {active.image ? (
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(min-width: 1024px) 56rem, 100vw"
                  className="object-contain"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-fg-muted">
                  <FileText aria-hidden="true" className="size-10" strokeWidth={1.5} />
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                    Preview unavailable
                  </span>
                </div>
              )}
            </div>

            {visible.length > 1 ? (
              <div className="mx-auto mt-4 flex max-w-3xl items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  aria-label="Previous certificate"
                  onClick={() => step(-1)}
                  className="rounded-full"
                >
                  <ChevronLeft aria-hidden="true" strokeWidth={1.9} />
                </Button>
                <span
                  aria-live="polite"
                  className="font-mono text-[0.6875rem] tracking-[0.12em] text-fg-muted uppercase"
                >
                  {String(position + 1).padStart(2, "0")} /{" "}
                  {String(visible.length).padStart(2, "0")}
                </span>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  aria-label="Next certificate"
                  onClick={() => step(1)}
                  className="rounded-full"
                >
                  <ChevronRight aria-hidden="true" strokeWidth={1.9} />
                </Button>
              </div>
            ) : null}
          </div>

          <div className="p-6 pr-16">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Badge variant="accent" className="tracking-[0.02em] normal-case">
                {active.category}
              </Badge>
              <span className="font-mono text-[0.6875rem] tracking-[0.1em] text-fg-muted uppercase">
                Issued {formatCertificateDate(active.issueDate)}
              </span>
            </div>

            <DialogTitle className="mt-3 font-heading text-xl leading-snug font-semibold tracking-[-0.02em] text-fg sm:text-2xl">
              {active.title}
            </DialogTitle>
            <DialogDescription className="mt-1.5 text-sm leading-relaxed text-fg-muted">
              {active.issuer}
              {active.credentialId ? ` · Credential ID ${active.credentialId}` : ""}
            </DialogDescription>

            {credentialUrl ? (
              <a
                href={credentialUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Verify credential
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.9} />
              </a>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
