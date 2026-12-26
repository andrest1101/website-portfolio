"use client";

import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import type { KeyboardEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ExternalAnchor } from "@/components/ui/external-anchor";
import { ZoomableImage } from "@/components/ui/zoomable-image";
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
 *
 * The stage fills whatever height the dialog has in both states, so the
 * footer never clips on short viewports. The download action sits in the
 * dialog's top strip; it is rendered after the stage in DOM order so opening
 * the viewer still focuses the zoomable image first.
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
  const [maximized, setMaximized] = useState(false);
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
        className={
          maximized
            ? "image-viewer-dialog !top-0 !left-0 flex !h-dvh !max-h-none !w-full !max-w-none !translate-x-0 !translate-y-0 flex-col gap-0 overflow-hidden rounded-none p-0"
            : "image-viewer-dialog flex h-[min(calc(100svh_-_2rem),40rem)] w-[calc(100%-2rem)] max-w-5xl flex-col gap-0 overflow-hidden p-0 sm:max-w-5xl"
        }
      >
        <DialogTitle className="sr-only">{t("viewer")}</DialogTitle>
        <DialogDescription className="sr-only">
          {active.title ? `${active.title} · ` : ""}
          {category} · {counter}
        </DialogDescription>

        <div className="image-viewer-panel flex min-h-0 flex-1 flex-col bg-surface-2 p-4 pt-14 sm:p-6 sm:pt-14">
          <div
            key={active.src}
            className="image-viewer-media media-image-in relative min-h-0 w-full flex-1"
          >
            <ZoomableImage
              src={active.src}
              alt={
                active.title
                  ? `${active.title} (${category})`
                  : t("workAlt", { category, index: position + 1 })
              }
              width={active.width}
              height={active.height}
              unoptimized
              maximized={maximized}
              onToggleMaximize={() => setMaximized((value) => !value)}
            />
          </div>
        </div>

        <div className="flex flex-none items-center justify-between gap-3 border-t border-border bg-surface p-4">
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

        <ExternalAnchor
          href={active.downloadUrl}
          aria-label={
            active.title
              ? t("downloadTitledLabel", { category, title: active.title })
              : t("downloadLabel", { category, index: position + 1 })
          }
          title={t("download")}
          className="absolute top-3 left-3 z-20 inline-flex size-11 items-center justify-center rounded-full border border-border bg-bg/90 text-fg shadow-sm backdrop-blur transition-colors duration-200 hover:border-accent/40 hover:bg-surface-2 hover:text-accent-strong"
        >
          <Download aria-hidden="true" className="size-4" strokeWidth={1.9} />
        </ExternalAnchor>
      </DialogContent>
    </Dialog>
  );
}
