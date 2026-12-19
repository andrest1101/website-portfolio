import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LocalizedLink } from "@/components/ui/localized-link";
import { categoryMessageKey } from "@/lib/categories";
import { getProjectIndex } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

import { ProjectCover } from "./project-cover";
import { ProjectLinks } from "./project-links";
import { ProjectStatusLabel } from "./project-status";

type ProjectCardProps = {
  project: Project;
  variant?: "flagship" | "default";
  showFeaturedBadge?: boolean;
  /** Render category labels (used in the full project collection). */
  showCategories?: boolean;
  className?: string;
  headingLevel?: "h2" | "h3";
};

/**
 * Shared project card. `flagship` uses a horizontal editorial composition on
 * desktop; `default` is a consistent vertical card for grids and listings.
 */
export function ProjectCard({
  project,
  variant = "default",
  showFeaturedBadge = false,
  showCategories = false,
  className,
  headingLevel = "h3",
}: ProjectCardProps) {
  const t = useTranslations("ProjectCard");
  const tCategories = useTranslations("Categories");
  const Heading = headingLevel;
  const isFlagship = variant === "flagship";
  const index = getProjectIndex(project.slug);
  const titleId = `project-${project.slug}-${variant}-title`;
  const showFeaturedLabel = showFeaturedBadge && project.featured;
  const showMetaRow = showFeaturedLabel || project.status !== undefined;

  return (
    <article
      aria-labelledby={titleId}
      data-tilt=""
      data-tilt-strength={isFlagship ? "1.1" : "2.6"}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface",
        className,
      )}
    >
      <ProjectCover
        project={project}
        index={index}
        sizes={
          isFlagship
            ? "(min-width: 1024px) 70vw, 100vw"
            : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        }
        className="aspect-[16/9] border-b border-border"
        actionLabel={t("openCaseStudy")}
      />

      <div className={cn("flex flex-1 flex-col", isFlagship ? "p-6 sm:p-8" : "p-5 sm:p-6")}>
        {showMetaRow ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {showFeaturedLabel ? <Badge variant="accent">{t("featured")}</Badge> : null}
            {project.status ? <ProjectStatusLabel status={project.status} /> : null}
          </div>
        ) : null}

        <Heading
          id={titleId}
          className={cn(
            "font-heading font-semibold tracking-[-0.025em] text-fg",
            showMetaRow ? "mt-4" : "",
            isFlagship
              ? "text-2xl leading-[1.1] sm:text-3xl md:text-[2.125rem]"
              : "text-xl leading-snug sm:text-[1.375rem]",
          )}
        >
          <LocalizedLink
            href={`/projects/${project.slug}`}
            className="relative rounded-sm transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 group-hover:after:scale-x-100 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {project.title}
          </LocalizedLink>
        </Heading>

        <p
          className={cn(
            "mt-3 text-fg-muted",
            isFlagship ? "type-body measure" : "text-sm leading-relaxed sm:text-[0.9375rem]",
          )}
        >
          {project.summary}
        </p>

        {showCategories && project.categories.length > 0 ? (
          <p className="mt-4 font-mono text-[0.6875rem] leading-relaxed tracking-[0.1em] text-fg-muted uppercase">
            <span className="sr-only">{t("categories")} </span>
            {project.categories
              .map((category) => tCategories(categoryMessageKey(category)))
              .join(" / ")}
          </p>
        ) : null}

        {project.stack.length > 0 ? (
          <ul
            aria-label={`${project.title} technology stack`}
            className={cn("flex flex-wrap gap-1.5", isFlagship ? "mt-6" : "mt-5")}
          >
            {project.stack.map((technology) => (
              <li key={technology}>
                <Badge
                  variant="outline"
                  className="tracking-[0.02em] normal-case transition-colors duration-300 group-hover:border-accent/35"
                >
                  {technology}
                </Badge>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-5 gap-y-2 pt-6">
          {isFlagship ? (
            <Button asChild className="rounded-full">
              <LocalizedLink
                href={`/projects/${project.slug}`}
                aria-label={t("viewCaseStudyLabel", { title: project.title })}
              >
                {t("viewCaseStudy")}
                <ArrowRight aria-hidden="true" strokeWidth={1.9} />
              </LocalizedLink>
            </Button>
          ) : (
            <LocalizedLink
              href={`/projects/${project.slug}`}
              aria-label={t("caseStudyLabel", { title: project.title })}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg transition-colors duration-200 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {t("caseStudy")}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.9}
              />
            </LocalizedLink>
          )}
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
