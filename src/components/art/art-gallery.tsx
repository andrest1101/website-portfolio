"use client";

import { ZoomIn } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Artwork } from "@content/art";

const ArtLightbox = lazy(() =>
  import("./art-lightbox").then((mod) => ({ default: mod.ArtLightbox })),
);

type ArtGalleryProps = {
  artworks: readonly Artwork[];
  className?: string;
};

/**
 * Masonry gallery for the hand-drawn works. Every piece opens in a lightbox;
 * the dialog bundle is loaded on demand the first time a work is opened.
 */
export function ArtGallery({ artworks, className }: ArtGalleryProps) {
  const t = useTranslations("ArtPage");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  // Stagger the works already on screen when the page opens. Below-fold items
  // are left to the scroll reveals so the two animations never overlap.
  useEffect(() => {
    const list = listRef.current;

    if (!list || prefersReducedMotion()) {
      return;
    }

    const items = [...list.querySelectorAll<HTMLElement>("li")].filter(
      (item) => item.getBoundingClientRect().top < window.innerHeight * 0.9,
    );

    items.forEach((item, position) => {
      const animation = item.animate(
        [
          { opacity: 0, transform: "translate3d(0, 16px, 0) scale(0.98)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 420,
          delay: position * 45,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "backwards",
        },
      );
      animation.id = "art-enter";
    });
  }, []);

  if (artworks.length === 0) {
    return null;
  }

  function openAt(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
    setLightboxLoaded(true);
    setOpen(true);
  }

  function prefetchLightbox() {
    void import("./art-lightbox");
  }

  return (
    <>
      <ul
        ref={listRef}
        className={cn("mt-8 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4", className)}
      >
        {artworks.map((artwork, index) => {
          const number = String(index + 1).padStart(2, "0");

          return (
            <li
              key={artwork.src}
              className="mb-3 break-inside-avoid sm:mb-4"
              data-reveal=""
              data-reveal-variant="zoom"
              data-reveal-delay={index % 4 === 0 ? undefined : (index % 4) * 60}
            >
              <button
                type="button"
                onClick={(event) => openAt(index, event.currentTarget)}
                onPointerEnter={prefetchLightbox}
                onFocus={prefetchLightbox}
                aria-label={t("openLabel", { index: number })}
                data-tilt=""
                data-tilt-strength="1.4"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-surface-2 transition-colors duration-300 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <Image
                  src={artwork.src}
                  alt={t("artworkAlt", { index: number })}
                  width={artwork.width}
                  height={artwork.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  quality={90}
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-85 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <ZoomIn className="size-3.5" strokeWidth={1.9} />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-md border border-border bg-bg/85 px-1.5 py-0.5 font-mono text-[0.625rem] tracking-[0.1em] text-fg-muted uppercase backdrop-blur"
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
          <ArtLightbox
            artworks={artworks}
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
