"use client";

import { useTranslations } from "next-intl";
import { useState, type CSSProperties } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { categoryMessageKey } from "@/lib/categories";
import { filterProjectsByCategory } from "@/lib/content";
import type { Project, ProjectCategory } from "@/types/content";

type ProjectFilter = ProjectCategory | "all";

type ProjectsExplorerProps = {
  projects: readonly Project[];
  categories: readonly ProjectCategory[];
};

/**
 * Client-side project filter. Filtering is local state only; no backend is
 * required. Filter buttons expose their pressed state, and the result count is
 * announced politely for assistive technology.
 */
export function ProjectsExplorer({ projects, categories }: ProjectsExplorerProps) {
  const t = useTranslations("ProjectsPage");
  const tCategories = useTranslations("Categories");
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const filtered = filterProjectsByCategory(projects, activeFilter);

  const activeLabel =
    activeFilter === "all" ? t("all") : tCategories(categoryMessageKey(activeFilter));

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
          {t("all")}
          <span aria-hidden="true" className="font-mono text-[0.6875rem] tracking-[0.06em]">
            {projects.length}
          </span>
        </Button>

        {categories.map((category) => {
          const count = projects.filter((project) => project.categories.includes(category)).length;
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
              {tCategories(categoryMessageKey(category))}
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
            ? t("showingAll", { count: projects.length })
            : t("showingFiltered", { count: filtered.length, category: activeLabel })}
        </p>
        <p className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
          {t("total", { count: projects.length })}
        </p>
      </div>

      {filtered.length > 0 ? (
        <ul
          key={activeFilter}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filtered.map((project, index) => (
            <li
              key={project.slug}
              className="card-enter h-full"
              style={{ "--enter-delay": `${index * 55}ms` } as CSSProperties}
            >
              <ProjectCard project={project} variant="default" showFeaturedBadge showCategories />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card-enter mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center sm:p-10">
          <h2 className="type-h3 text-fg">{t("emptyTitle", { category: activeLabel })}</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-fg-muted">
            {t("emptyDescription")}
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setActiveFilter("all")}
              className="rounded-full"
            >
              {t("showAll")}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
