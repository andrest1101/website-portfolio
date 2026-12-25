import Image from "next/image";

import { cn } from "@/lib/utils";
import type { FigmaProjectWork } from "@content/design";

type FigmaProjectVisualProps = {
  project: FigmaProjectWork;
  sizes: string;
  className?: string;
};

/**
 * Layered preview of a Figma project album: the cover screen sits in the
 * center with two neighboring screens peeking out behind it. Purely
 * decorative, so the interactive card or link around it carries the
 * accessible name. The cover screenshot is served unoptimized to keep it
 * sharp; the smaller side previews use quality 90.
 */
export function FigmaProjectVisual({ project, sizes, className }: FigmaProjectVisualProps) {
  const total = project.screens.length;
  const coverIndex = project.screens.findIndex((screen) => screen.src === project.cover.src);
  const centerIndex = coverIndex >= 0 ? coverIndex : 0;
  const left = total > 2 ? project.screens[(centerIndex + 1) % total] : null;
  const right = total > 2 ? project.screens[(centerIndex + 2) % total] : null;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "figma-stage pointer-events-none relative block h-full w-full overflow-hidden",
        className,
      )}
    >
      <span className="technical-grid absolute inset-0 opacity-45" />
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_62%)]" />

      {left ? (
        <span className="absolute top-[15%] left-[7%] z-0 aspect-[440/956] h-[68%] origin-bottom-right -rotate-[7deg] overflow-hidden rounded-[0.9rem] border border-border/80 bg-bg opacity-75 shadow-lg transition-[translate,rotate,opacity] duration-700 ease-out group-hover:-translate-x-[5%] group-hover:-rotate-[10deg] group-hover:opacity-95">
          <Image src={left.src} alt="" fill sizes={sizes} quality={90} className="object-contain" />
        </span>
      ) : null}

      {right ? (
        <span className="absolute top-[15%] right-[7%] z-0 aspect-[440/956] h-[68%] origin-bottom-left rotate-[7deg] overflow-hidden rounded-[0.9rem] border border-border/80 bg-bg opacity-75 shadow-lg transition-[translate,rotate,opacity] duration-700 ease-out group-hover:translate-x-[5%] group-hover:rotate-[10deg] group-hover:opacity-95">
          <Image
            src={right.src}
            alt=""
            fill
            sizes={sizes}
            quality={90}
            className="object-contain"
          />
        </span>
      ) : null}

      <span className="absolute top-1/2 left-1/2 z-10 aspect-[440/956] h-[86%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.15rem] border-[3px] border-fg/10 bg-bg shadow-2xl ring-1 ring-black/5 transition-[scale] duration-700 ease-out group-hover:scale-[1.035]">
        <Image
          src={project.cover.src}
          alt=""
          fill
          sizes={sizes}
          unoptimized
          className="object-contain"
        />
      </span>
    </span>
  );
}
