"use client";

import { ZoomIn } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { lazy, Suspense, useRef, useState, type CSSProperties } from "react";

import { Button } from "@/components/ui/button";
import { designCategories } from "@content/design";
import type { DesignCategory, DesignWork } from "@content/design";

const DesignLightbox = lazy(() =>
  import("./design-lightbox").then((mod) => ({ default: mod.DesignLightbox })),
);

type DesignFilter = DesignCategory | "all";

type DesignGalleryProps = {
  works: readonly DesignWork[];
};

/**
 * Filterable masonry gallery for the design collection. Every piece opens in
 * a lightbox; the dialog bundle is loaded on demand the first time a work is
 * opened. Images are served unoptimized so the owner's PNG screenshots keep
 * their original sharpness.
 */
export function DesignGallery({ works }: DesignGalleryProps) {
  const t = useTranslations("DesignPage");
  const tCategories = useTranslations("DesignCategories");
  const [activeFilter, setActiveFilter] = useState<DesignFilter>("all");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const categories = designCategories.filter((category) =>
    works.some((work) => work.category === category),
  );
  const filtered =
    activeFilter === "all" ? works : works.filter((work) => work.category === activeFilter);
  const activeLabel = activeFilter === "all" ? t("all") : tCategories(activeFilter);

  function openAt(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
    setLightboxLoaded(true);
    setOpen(true);
  }

  function prefetchLightbox() {
    void import("./design-lightbox");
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

      <ul key={activeFilter} className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((work, index) => {
          const number = String(index + 1).padStart(2, "0");
          const category = tCategories(work.category);

          return (
            <li
              key={work.src}
              className="card-enter mb-4 break-inside-avoid"
              style={
                {
                  "--enter-delay": `${Math.min(index, 12) * 45}ms`,
                } as CSSProperties
              }
            >
              <button
                type="button"
                onClick={(event) => openAt(index, event.currentTarget)}
                onPointerEnter={prefetchLightbox}
                onFocus={prefetchLightbox}
                aria-label={t("openLabel", { category, index: number })}
                data-tilt=""
                data-tilt-strength="1.1"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-surface-2 transition-colors duration-300 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <Image
                  src={work.src}
                  alt={t("workAlt", { category, index: index + 1 })}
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
                  className="pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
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
            works={filtered}
            index={activeIndex}
            open={open}
            onOpenChange={setOpen}
            onIndexChange={setActiveIndex}
            onReturnFocus={() => triggerRef.current?.focus()}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
