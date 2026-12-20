"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProjectImage } from "@/types/content";

type ProjectGalleryLightboxProps = {
  images: readonly ProjectImage[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange: (index: number) => void;
  onReturnFocus: () => void;
};

/**
 * Full-size viewer for project images, loaded on demand. Radix Dialog handles
 * Escape, focus trapping, and focus return; arrow keys move between images.
 */
export function ProjectGalleryLightbox({
  images,
  index,
  open,
  onOpenChange,
  onIndexChange,
  onReturnFocus,
}: ProjectGalleryLightboxProps) {
  const t = useTranslations("ProjectGallery");
  const position = Math.min(index, images.length - 1);
  const active = images[position];

  if (!active) {
    return null;
  }

  const counter = t("counter", {
    index: String(position + 1).padStart(2, "0"),
    total: String(images.length).padStart(2, "0"),
  });

  function step(direction: 1 | -1) {
    onIndexChange((position + direction + images.length) % images.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (images.length < 2) {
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
        className="max-h-[92svh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-5xl"
      >
        <DialogTitle className="sr-only">{t("viewer")}</DialogTitle>
        <DialogDescription className="sr-only">{counter}</DialogDescription>

        <div className="bg-surface-2 p-4 pt-14 sm:p-6 sm:pt-14">
          <div
            key={active.src}
            className="media-image-in relative h-[68svh] w-full overflow-hidden rounded-xl border border-border bg-bg"
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              quality={90}
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border bg-surface p-4">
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
            {counter}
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
      </DialogContent>
    </Dialog>
  );
}
