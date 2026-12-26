"use client";

import { ZoomIn } from "lucide-react";
import { useTranslations } from "next-intl";
import { lazy, Suspense, useRef, useState } from "react";

import type { ProjectImage } from "@/types/content";

const ProjectGalleryLightbox = lazy(() =>
  import("./project-gallery-lightbox").then((mod) => ({
    default: mod.ProjectGalleryLightbox,
  })),
);

type ProjectCoverZoomProps = {
  image: ProjectImage;
};

/**
 * Magnifier control for the case-study hero cover. The cover sits outside any
 * link here, so it can open the shared zoomable viewer without changing the
 * project card navigation. The dialog bundle loads on demand.
 */
export function ProjectCoverZoom({ image }: ProjectCoverZoomProps) {
  const t = useTranslations("ProjectGallery");
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [session, setSession] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function openViewer() {
    // Remount the viewer per opening so a maximized session never carries over.
    setSession((value) => value + 1);
    setLoaded(true);
    setOpen(true);
  }

  function prefetchViewer() {
    void import("./project-gallery-lightbox");
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openViewer}
        onPointerEnter={prefetchViewer}
        onFocus={prefetchViewer}
        aria-label={t("zoomImage")}
        className="absolute right-3 bottom-3 z-10 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-bg/90 px-3 py-1.5 text-xs font-medium text-fg shadow-sm backdrop-blur transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <ZoomIn aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
        <span>{t("zoomImage")}</span>
      </button>

      {loaded ? (
        <Suspense fallback={null}>
          <ProjectGalleryLightbox
            key={session}
            images={[image]}
            index={0}
            open={open}
            onOpenChange={setOpen}
            onIndexChange={() => undefined}
            onReturnFocus={() => triggerRef.current?.focus()}
          />
        </Suspense>
      ) : null}
    </>
  );
}
