"use client";

import { useState, type CSSProperties } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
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
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const filtered = filterProjectsByCategory(projects, activeFilter);

  const activeLabel = activeFilter === "all" ? "all categories" : activeFilter.toLowerCase();

  const totalLabel = projects.length === 1 ? "project" : "projects";
  const resultLabel = filtered.length === 1 ? "project" : "projects";

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={activeFilter === "all" ? "primary" : "secondary"}
          aria-pressed={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          className="rounded-full"
        >
          All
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
              {category}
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
            ? `Showing all ${projects.length} ${totalLabel}.`
            : `Showing ${filtered.length} ${resultLabel} in ${activeFilter}.`}
        </p>
        <p className="font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase">
          {projects.length > 0 ? `${projects.length} ${totalLabel} total` : "No projects"}
        </p>
      </div>

      {filtered.length > 0 ? (
        <ul key={activeFilter} className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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
          <h2 className="type-h3 text-fg">No projects in {activeLabel} yet.</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-fg-muted">
            This filter does not have any verified projects right now. Choose another category or
            return to the complete collection.
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setActiveFilter("all")}
              className="rounded-full"
            >
              Show all projects
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
