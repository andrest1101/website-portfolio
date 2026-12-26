"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Info } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ExternalAnchor } from "@/components/ui/external-anchor";
import { ZoomableImage } from "@/components/ui/zoomable-image";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { FigmaProjectWork } from "@content/design";

type FigmaAlbumDialogProps = {
  project: FigmaProjectWork;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReturnFocus: () => void;
};

/**
 * Album viewer for a Figma project, loaded on demand. Radix Dialog handles
 * Escape, focus trapping, and focus return; arrow keys, Home, and End move
 * between the static screens while the filmstrip keeps the active screen in
 * view. Nothing here simulates an interactive prototype; the sidebar carries
 * the owner-supplied Figma file link for visitors who want the source design.
 * Maximizing fills the viewport and keeps the stage above the fold on small
 * screens; the metadata sidebar remains reachable by scrolling below it.
 */
export function FigmaAlbumDialog({
  project,
  open,
  onOpenChange,
  onReturnFocus,
}: FigmaAlbumDialogProps) {
  const [maximized, setMaximized] = useState(false);
  const t = useTranslations("DesignPage");
  const tCategories = useTranslations("DesignCategories");
  const total = project.screens.length;
  const coverPosition = Math.max(
    0,
    project.screens.findIndex((item) => item.src === project.cover.src),
  );
  // Start each visit on the cover screen shown on the album card; the dialog
  // resets to this position when it closes.
  const [index, setIndex] = useState(coverPosition);
  const filmstripRef = useRef<HTMLDivElement | null>(null);

  const position = Math.min(index, total - 1);
  const screen = project.screens[position];
  const multiple = total > 1;
  const counter = t("counter", {
    index: String(position + 1).padStart(2, "0"),
    total: String(total).padStart(2, "0"),
  });

  // Keep the active thumbnail centred in the filmstrip as the screen changes.
  useEffect(() => {
    if (!open) {
      return;
    }

    const strip = filmstripRef.current;
    const active = strip?.querySelector<HTMLElement>('[data-active="true"]');

    if (!strip || !active) {
      return;
    }

    const left = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, left),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [open, position]);

  if (!screen) {
    return null;
  }

  function go(next: number) {
    setIndex((next + total) % total);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!multiple) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(position + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(position - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setIndex(total - 1);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        onKeyDown={handleKeyDown}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          setIndex(coverPosition);
          onReturnFocus();
        }}
        className={
          maximized
            ? "image-viewer-dialog !top-0 !left-0 flex !h-dvh !max-h-none !w-full !max-w-none !translate-x-0 !translate-y-0 flex-col gap-0 overflow-hidden rounded-none p-0"
            : "image-viewer-dialog flex h-[min(46rem,92svh)] w-full max-w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-6xl lg:max-w-[80rem]"
        }
      >
        <DialogTitle className="sr-only">
          {t("albumDialogTitle", { title: project.title })}
        </DialogTitle>
        <DialogDescription className="sr-only">{project.summary}</DialogDescription>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:overflow-hidden">
          <div
            className={cn(
              "flex flex-col bg-surface-2 lg:min-h-0 lg:flex-1",
              maximized ? "h-full min-h-0 shrink-0 lg:h-auto" : "shrink-0",
            )}
          >
            <div
              className={
                maximized
                  ? "image-viewer-media relative flex min-h-0 flex-1 items-center justify-center p-3 pt-14 sm:p-6 sm:pt-14 lg:p-8 lg:pt-14"
                  : "image-viewer-media relative flex h-[42svh] shrink-0 items-center justify-center p-4 pt-14 sm:h-[46svh] sm:p-6 sm:pt-14 lg:h-auto lg:min-h-0 lg:flex-1 lg:p-8 lg:pt-14"
              }
            >
              <div key={screen.src} className="media-image-in relative h-full w-full">
                <ZoomableImage
                  src={screen.src}
                  alt={t("screenAlt", {
                    index: position + 1,
                    total,
                    label: screen.label,
                  })}
                  width={screen.width}
                  height={screen.height}
                  unoptimized
                  allowTouchScroll
                  maximized={maximized}
                  onToggleMaximize={() => setMaximized((value) => !value)}
                />
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 sm:px-6">
              <Button
                type="button"
                variant="secondary"
                size="icon"
                aria-label={t("previousScreen")}
                disabled={!multiple}
                onClick={() => go(position - 1)}
                className="rounded-full"
              >
                <ChevronLeft aria-hidden="true" strokeWidth={1.9} />
              </Button>

              <div className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center">
                <span className="max-w-full truncate text-sm font-medium text-fg">
                  {screen.label}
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
                aria-label={t("nextScreen")}
                disabled={!multiple}
                onClick={() => go(position + 1)}
                className="rounded-full"
              >
                <ChevronRight aria-hidden="true" strokeWidth={1.9} />
              </Button>
            </div>

            <div
              ref={filmstripRef}
              role="group"
              aria-label={t("screenListLabel")}
              className="flex shrink-0 [scrollbar-width:thin] gap-2 overflow-x-auto border-t border-border bg-surface p-3 sm:p-4"
            >
              {project.screens.map((item, itemIndex) => {
                const isActive = itemIndex === position;

                return (
                  <button
                    key={item.src}
                    type="button"
                    data-active={isActive ? "true" : undefined}
                    aria-label={t("showScreen", { index: itemIndex + 1, label: item.label })}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setIndex(itemIndex)}
                    className={cn(
                      "relative h-20 min-w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border bg-surface-2 p-0.5 transition-[border-color,opacity,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:h-24",
                      isActive
                        ? "border-accent opacity-100 shadow-[0_0_0_1px_var(--accent)]"
                        : "border-border opacity-65 hover:border-fg/30 hover:opacity-100",
                    )}
                  >
                    <Image
                      src={item.src}
                      alt=""
                      width={item.width}
                      height={item.height}
                      sizes="64px"
                      quality={75}
                      className="h-full w-auto rounded-md"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <aside
            aria-label={t("albumDetailsLabel")}
            className="flex shrink-0 flex-col gap-5 border-t border-border bg-surface p-5 sm:p-6 lg:min-h-0 lg:overflow-y-auto lg:border-t-0 lg:border-l"
          >
            <div className="pr-10">
              <span className="inline-flex items-center rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.1em] text-fg-muted uppercase">
                {tCategories(project.category)}
              </span>
              <h2 className="mt-2.5 font-heading text-2xl leading-tight font-semibold tracking-tight text-fg sm:text-[1.75rem]">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{project.summary}</p>
            </div>

            <p className="flex items-start gap-2.5 rounded-xl border border-accent/30 bg-accent/5 p-3 text-xs leading-relaxed text-fg">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent-strong"
                strokeWidth={1.9}
              />
              <span>{t("staticNotice")}</span>
            </p>

            <ExternalAnchor
              href={project.figmaUrl}
              aria-label={t("viewInFigmaLabel", { title: project.title })}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-surface-2 px-4 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent/40 hover:bg-bg hover:text-accent-strong"
            >
              <ExternalLink aria-hidden="true" className="size-4" strokeWidth={1.9} />
              {t("viewInFigma")}
            </ExternalAnchor>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
              <div>
                <dt className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                  {t("year")}
                </dt>
                <dd className="mt-1 text-fg">{project.year}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                  {t("role")}
                </dt>
                <dd className="mt-1 text-fg">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                  {t("team")}
                </dt>
                <dd className="mt-1 text-fg">{project.team}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                  {t("tools")}
                </dt>
                <dd className="mt-1 text-fg">{project.tools}</dd>
              </div>
            </dl>

            <div className="border-t border-border pt-4">
              <h3 className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                {t("aboutProject")}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{project.description}</p>
            </div>

            <div className="border-t border-border pt-4">
              <h3 className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                {t("responsibilityLabel")}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                {project.responsibility}
              </p>
            </div>

            <div className="border-t border-border pt-4">
              <h3 className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                {t("learningLabel")}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{project.learning}</p>
            </div>
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}
