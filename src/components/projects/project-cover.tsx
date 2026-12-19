import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ViewTransition } from "react";

import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

type ProjectCoverProps = {
  project: Project;
  index: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  actionLabel?: string;
};

/**
 * Project cover with an honest typographic fallback.
 *
 * When no verified screenshot exists, a clearly labelled typographic cover is
 * rendered instead. It never pretends to be a product screenshot.
 */
export function ProjectCover({
  project,
  index,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  actionLabel,
}: ProjectCoverProps) {
  const t = useTranslations("ProjectCover");
  const cover = project.cover;
  const number = String(index + 1).padStart(2, "0");

  return (
    <ViewTransition name={`project-cover-${project.slug}`} share="morph" default="none">
      <div className={cn("sheen @container relative overflow-hidden bg-surface-2", className)}>
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6"
          >
            <div className="technical-grid absolute inset-0 [mask-image:linear-gradient(135deg,black,transparent_85%)] opacity-80" />
            <div className="relative flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.14em] text-fg-muted uppercase">
              <span>{t("project", { index: number })}</span>
              <span>{t("pending")}</span>
            </div>
            <div className="relative flex items-end gap-4">
              <span
                aria-hidden="true"
                className="mb-2 hidden h-px w-8 shrink-0 bg-accent sm:block"
              />
              <span className="min-w-0 font-heading text-[clamp(1.5rem,8.5cqw,3.25rem)] leading-[0.98] font-semibold tracking-[-0.035em] break-words text-fg">
                {project.title}
              </span>
            </div>
          </div>
        )}

        {actionLabel ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 z-10 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-border bg-bg/90 px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.08em] text-fg uppercase opacity-0 backdrop-blur transition-[opacity,transform] duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
          >
            {actionLabel}
            <ArrowUpRight className="size-3.5" strokeWidth={1.9} />
          </span>
        ) : null}
      </div>
    </ViewTransition>
  );
}
