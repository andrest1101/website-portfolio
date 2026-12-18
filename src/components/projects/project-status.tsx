import { cn } from "@/lib/utils";
import type { ProjectStage, ProjectStatus } from "@/types/content";

const dotStyles: Record<ProjectStage, string> = {
  "in-development": "bg-amber-500 dark:bg-amber-400",
  completed: "bg-accent",
  planned: "border border-fg-muted bg-transparent",
};

type ProjectStatusLabelProps = {
  status: ProjectStatus;
  className?: string;
};

/** Status is always written out; the dot only reinforces it, never replaces it. */
export function ProjectStatusLabel({ status, className }: ProjectStatusLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.1em] text-fg-muted uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dotStyles[status.stage])} />
      <span>{status.label}</span>
    </span>
  );
}
