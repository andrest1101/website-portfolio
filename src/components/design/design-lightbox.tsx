"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ImageDesignWork } from "@content/design";

type DesignLightboxProps = {
  works: readonly ImageDesignWork[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange: (index: number) => void;
  onReturnFocus: () => void;
};

/**
 * Full-size viewer for the image works in the design gallery (SOLIDWORKS,
 * AutoCAD, posters), loaded on demand. Radix Dialog handles Escape, focus
 * trapping, and focus return; arrow keys move between the image works that
 * are currently shown. Figma project albums use their own dialog.
 */
export function DesignLightbox({
  works,
  index,
  open,
  onOpenChange,
  onIndexChange,
  onReturnFocus,
}: DesignLightboxProps) {
  const t = useTranslations("DesignPage");
  const tCategories = useTranslations("DesignCategories");
  const position = Math.min(index, works.length - 1);
  const active = works[position];

  if (!active) {
    return null;
  }

  const category = tCategories(active.category);
  const counter = t("counter", {
    index: String(position + 1).padStart(2, "0"),
    total: String(works.length).padStart(2, "0"),
  });
  const multiple = works.length > 1;

  function step(direction: 1 | -1) {
    onIndexChange((position + direction + works.length) % works.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!multiple) {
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
        className="max-h-[92svh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-6xl"
      >
        <DialogTitle className="sr-only">{t("viewer")}</DialogTitle>
        <DialogDescription className="sr-only">
          {active.title ? `${active.title} · ` : ""}
          {category} · {counter}
        </DialogDescription>

        <div className="bg-surface-2 p-4 pt-14 sm:p-6 sm:pt-14">
          <div
            key={active.src}
            className="media-image-in relative h-[68svh] w-full overflow-hidden rounded-xl border border-border bg-bg"
          >
            <Image
              src={active.src}
              alt={
                active.title
                  ? `${active.title} (${category})`
                  : t("workAlt", { category, index: position + 1 })
              }
              fill
              sizes="(min-width: 1024px) 72rem, 100vw"
              unoptimized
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
            disabled={!multiple}
            onClick={() => step(-1)}
            className="rounded-full"
          >
            <ChevronLeft aria-hidden="true" strokeWidth={1.9} />
          </Button>

          <div className="flex min-w-0 flex-col items-center gap-1">
            {active.title ? (
              <span className="max-w-full truncate text-sm font-medium text-fg">
                {active.title}
              </span>
            ) : null}
            <span className="max-w-full truncate rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.625rem] tracking-[0.1em] text-fg-muted uppercase">
              {category}
            </span>
            <span
              aria-live="polite"
              className="font-mono text-[0.6875rem] tracking-[0.12em] text-fg-muted uppercase"
            >
              {counter}
            </span>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label={t("next")}
            disabled={!multiple}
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
