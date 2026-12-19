import { ArrowUpRight, CodeXml, ExternalLink } from "lucide-react";

import { getProjectLinks, type ProjectLinkItem } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

const linkIcons: Record<ProjectLinkItem["kind"], typeof CodeXml> = {
  repository: CodeXml,
  live: ExternalLink,
  demo: ArrowUpRight,
};

type ProjectLinksProps = {
  project: Project;
  className?: string;
};

/** External project links; renders nothing when no verified URL exists. */
export function ProjectLinks({ project, className }: ProjectLinksProps) {
  const links = getProjectLinks(project);

  if (links.length === 0) {
    return null;
  }

  return (
    <ul className={cn("flex flex-wrap items-center gap-x-4 gap-y-1", className)}>
      {links.map((link) => {
        const Icon = linkIcons[link.kind];

        return (
          <li key={`${link.kind}-${link.href}`}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg transition-colors duration-200 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon aria-hidden="true" className="size-4" strokeWidth={1.9} />
              {link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
