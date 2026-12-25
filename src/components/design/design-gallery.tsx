"use client";

import { ArrowUpRight, Images, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { lazy, Suspense, useRef, useState, type CSSProperties } from "react";

import { FigmaProjectVisual } from "@/components/design/figma-project-visual";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { designCategories } from "@content/design";
import type {
  DesignCategory,
  DesignWork,
  FigmaProjectWork,
  ImageDesignWork,
} from "@content/design";

const DesignLightbox = lazy(() =>
  import("./design-lightbox").then((mod) => ({ default: mod.DesignLightbox })),
);

const FigmaAlbumDialog = lazy(() =>
  import("./figma-album-dialog").then((mod) => ({ default: mod.FigmaAlbumDialog })),
);

type DesignFilter = DesignCategory | "all";

type DesignGalleryProps = {
  works: readonly DesignWork[];
};

/**
 * Filterable masonry gallery for the design collection. Image works open in a
 * lightbox that only cycles through images, so card numbers match the viewer
 * counter. Figma projects are album cards that open a dedicated screen viewer.
 * Both dialog bundles load on demand the first time a work is opened. Images
 * are served unoptimized so the owner's screenshots keep their sharpness.
 */
export function DesignGallery({ works }: DesignGalleryProps) {
  const t = useTranslations("DesignPage");
  const tCategories = useTranslations("DesignCategories");
  const [activeFilter, setActiveFilter] = useState<DesignFilter>("all");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const [album, setAlbum] = useState<FigmaProjectWork | null>(null);
  const [albumOpen, setAlbumOpen] = useState(false);
  const [albumLoaded, setAlbumLoaded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const categories = designCategories.filter((category) =>
    works.some((work) => work.category === category),
  );
  const filtered =
    activeFilter === "all" ? works : works.filter((work) => work.category === activeFilter);
  const imageWorks = filtered.filter((work): work is ImageDesignWork => work.kind === "image");
  const imagePositionById = new Map(imageWorks.map((work, index) => [work.id, index]));
  const activeLabel = activeFilter === "all" ? t("all") : tCategories(activeFilter);
  // Figma albums and posters read better as two wider columns that fill the
  // row; the image-only categories keep the three-column masonry rhythm.
  const wideCards = activeFilter === "figma" || activeFilter === "poster";

  function openImageAt(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
    setLightboxLoaded(true);
    setOpen(true);
  }

  function openAlbum(project: FigmaProjectWork, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setAlbum(project);
    setAlbumLoaded(true);
    setAlbumOpen(true);
  }

  function prefetchLightbox() {
    void import("./design-lightbox");
  }

  function prefetchAlbum() {
    void import("./figma-album-dialog");
  }

  if (works.length === 0) {
    return (
      <p className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-fg-muted">
        {t("empty")}
      </p>
    );
  }

  return (
    <div>
      <div role="group" aria-label={t("filterLabel")} className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={activeFilter === "all" ? "primary" : "secondary"}
          aria-pressed={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          className="rounded-full"
        >
          {t("all")}{" "}
          <span aria-hidden="true" className="font-mono text-[0.6875rem] tracking-[0.06em]">
            {works.length}
          </span>
        </Button>

        {categories.map((category) => {
          const count = works.filter((work) => work.category === category).length;
          const isActive = activeFilter === category;

          return (
            <Button
              key={category}
              type="button"
              size="sm"
              variant={isActive ? "primary" : "secondary"}
              aria-pressed={isActive}
              onClick={() => setActiveFilter(category)}
              className="rounded-full"
            >
              {tCategories(category)}{" "}
              <span aria-hidden="true" className="font-mono text-[0.6875rem] tracking-[0.06em]">
                {count}
              </span>
            </Button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p role="status" aria-live="polite" className="text-sm text-fg-muted">
          {activeFilter === "all"
            ? t("showingAll", { count: filtered.length })
            : t("showingFiltered", { count: filtered.length, category: activeLabel })}
        </p>
        <p className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
          {t("total", { count: works.length })}
        </p>
      </div>

      <ul
        key={activeFilter}
        className={cn(
          "mt-8 columns-1 gap-4 sm:columns-2",
          wideCards ? "lg:columns-2" : "lg:columns-3",
        )}
      >
        {filtered.map((work, index) => {
          const category = tCategories(work.category);
          const delayStyle = {
            "--enter-delay": `${Math.min(index, 12) * 45}ms`,
          } as CSSProperties;

          if (work.kind === "figma") {
            const screenCount = work.screens.length;

            return (
              <li key={work.id} className="card-enter mb-4 break-inside-avoid" style={delayStyle}>
                <button
                  type="button"
                  onClick={(event) => openAlbum(work, event.currentTarget)}
                  onPointerEnter={prefetchAlbum}
                  onFocus={prefetchAlbum}
                  aria-label={t("openAlbumLabel", { title: work.title, count: screenCount })}
                  data-tilt=""
                  data-tilt-strength="1.1"
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface text-left transition-colors duration-300 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden border-b border-border bg-surface-2">
                    <FigmaProjectVisual project={work} sizes="(min-width: 1024px) 12vw, 24vw" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-2.5 rounded-md border border-border bg-bg/85 px-1.5 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.1em] text-fg-muted uppercase backdrop-blur"
                    >
                      {category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full border border-border bg-bg/85 text-fg-muted backdrop-blur transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent-strong"
                    >
                      <Images className="size-3.5" strokeWidth={1.9} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md border border-border bg-bg/85 px-1.5 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.1em] text-fg-muted uppercase backdrop-blur"
                    >
                      {t("screens", { count: screenCount })}
                    </span>
                  </span>

                  <span className="block p-4">
                    <span className="flex items-center justify-between gap-2 font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
                      <span>{work.year}</span>
                      <span>{work.tools}</span>
                    </span>
                    <span className="mt-1.5 block font-heading text-lg leading-snug font-semibold tracking-tight text-fg">
                      {work.title}
                    </span>
                    <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-fg-muted">
                      {work.summary}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent-strong">
                      {t("viewAlbum")}
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.9}
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </span>
                </button>
              </li>
            );
          }

          const imagePosition = imagePositionById.get(work.id) ?? 0;
          const number = String(imagePosition + 1).padStart(2, "0");

          return (
            <li key={work.id} className="card-enter mb-4 break-inside-avoid" style={delayStyle}>
              <button
                type="button"
                onClick={(event) => openImageAt(imagePosition, event.currentTarget)}
                onPointerEnter={prefetchLightbox}
                onFocus={prefetchLightbox}
                aria-label={
                  work.title
                    ? t("openTitledLabel", { category, title: work.title })
                    : t("openLabel", { category, index: imagePosition + 1 })
                }
                data-tilt=""
                data-tilt-strength="1.1"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-surface-2 transition-colors duration-300 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <Image
                  src={work.src}
                  alt={
                    work.title
                      ? `${work.title} (${category})`
                      : t("workAlt", { category, index: imagePosition + 1 })
                  }
                  width={work.width}
                  height={work.height}
                  unoptimized
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 rounded-md border border-border bg-bg/85 px-1.5 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.1em] text-fg-muted uppercase backdrop-blur"
                >
                  {category}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-85 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <ZoomIn className="size-3.5" strokeWidth={1.9} />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md border border-border bg-bg/85 px-1.5 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.1em] text-fg-muted uppercase backdrop-blur"
                >
                  {number}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {lightboxLoaded ? (
        <Suspense fallback={null}>
          <DesignLightbox
            works={imageWorks}
            index={activeIndex}
            open={open}
            onOpenChange={setOpen}
            onIndexChange={setActiveIndex}
            onReturnFocus={() => triggerRef.current?.focus()}
          />
        </Suspense>
      ) : null}

      {albumLoaded && album ? (
        <Suspense fallback={null}>
          <FigmaAlbumDialog
            key={album.slug}
            project={album}
            open={albumOpen}
            onOpenChange={setAlbumOpen}
            onReturnFocus={() => triggerRef.current?.focus()}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
