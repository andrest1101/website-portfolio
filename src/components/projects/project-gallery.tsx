"use client";

import { ZoomIn } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { lazy, Suspense, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/types/content";

const ProjectGalleryLightbox = lazy(() =>
  import("./project-gallery-lightbox").then((mod) => ({
    default: mod.ProjectGalleryLightbox,
  })),
);

type ProjectGalleryProps = {
  images: readonly ProjectImage[];
  className?: string;
};

/**
 * Project image gallery that keeps each image's intrinsic aspect ratio and
 * opens a full-size lightbox on demand. The dialog bundle is loaded the first
 * time an image is opened.
 */
export function ProjectGallery({ images, className }: ProjectGalleryProps) {
  const t = useTranslations("ProjectGallery");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const [lightboxSession, setLightboxSession] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (images.length === 0) {
    return null;
  }

  function openAt(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
    // Remount the viewer per opening so a maximized session never carries over.
    setLightboxSession((session) => session + 1);
    setLightboxLoaded(true);
    setOpen(true);
  }

  function prefetchLightbox() {
    void import("./project-gallery-lightbox");
  }

  return (
    <>
      <ul className={cn("columns-1 gap-4", images.length > 1 && "sm:columns-2", className)}>
        {images.map((image, index) => {
          const number = String(index + 1).padStart(2, "0");
          const aspectRatio =
            image.width && image.height ? `${image.width} / ${image.height}` : "16 / 10";

          return (
            <li key={image.src} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={(event) => openAt(index, event.currentTarget)}
                onPointerEnter={prefetchLightbox}
                onFocus={prefetchLightbox}
                aria-label={t("openImage", { index: number })}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-surface-2 transition-colors duration-300 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span className="relative block w-full" style={{ aspectRatio }}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 48vw, (min-width: 640px) 50vw, 100vw"
                    quality={90}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 grid size-8 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-85 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <ZoomIn className="size-3.5" strokeWidth={1.9} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {lightboxLoaded ? (
        <Suspense fallback={null}>
          <ProjectGalleryLightbox
            key={lightboxSession}
            images={images}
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
