"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { KeyboardEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Locale } from "@/i18n/routing";
import { formatCertificateDate, getSafeExternalUrl } from "@/lib/content";
import type { Certificate } from "@/types/content";

type CertificateLightboxProps = {
  certificates: readonly Certificate[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange: (index: number) => void;
  onReturnFocus: () => void;
};

/**
 * Certificate lightbox, loaded on demand the first time a preview is opened.
 * Radix Dialog handles Escape, focus trapping, and focus return; arrow keys
 * move between certificates.
 */
export function CertificateLightbox({
  certificates,
  index,
  open,
  onOpenChange,
  onIndexChange,
  onReturnFocus,
}: CertificateLightboxProps) {
  const t = useTranslations("CertificateGallery");
  const locale = useLocale() as Locale;
  const position = Math.min(index, certificates.length - 1);
  const active = certificates[position];

  if (!active) {
    return null;
  }

  const credentialUrl = getSafeExternalUrl(active.credentialUrl);

  function step(direction: 1 | -1) {
    onIndexChange((position + direction + certificates.length) % certificates.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (certificates.length < 2) {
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        onKeyDown={handleKeyDown}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onReturnFocus();
        }}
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
                  {t("previewUnavailable")}
                </span>
              </div>
            )}
          </div>

          {certificates.length > 1 ? (
            <div className="mx-auto mt-4 flex max-w-3xl items-center justify-between gap-3">
              <Button
                type="button"
                variant="secondary"
                size="icon"
                aria-label={t("previous")}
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
                {String(certificates.length).padStart(2, "0")}
              </span>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                aria-label={t("next")}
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
              {t("issued", { date: formatCertificateDate(active.issueDate, locale) })}
            </span>
          </div>

          <DialogTitle className="mt-3 font-heading text-xl leading-snug font-semibold tracking-[-0.02em] text-fg sm:text-2xl">
            {active.title}
          </DialogTitle>
          <DialogDescription className="mt-1.5 text-sm leading-relaxed text-fg-muted">
            {active.issuer}
            {active.credentialId ? ` · ${t("credentialId")} ${active.credentialId}` : ""}
          </DialogDescription>

          {credentialUrl ? (
            <a
              href={credentialUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {t("verifyCredential")}
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.9} />
            </a>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
