import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAllProjects, getFeaturedProjects } from "@/lib/content";

export function FeaturedProjects() {
  const featured = getFeaturedProjects(3);
  const totalProjects = getAllProjects().length;
  const flagship = featured.find((project) => project.cover !== undefined) ?? featured[0];
  const secondary = flagship ? featured.filter((project) => project.slug !== flagship.slug) : [];

  return (
    <Section id="projects" titleId="projects-title" className="bg-surface/50">
      <Reveal>
        <SectionHeading
          index="02"
          eyebrow="Selected Work"
          titleId="projects-title"
          title="Projects built to explore practical problems."
          description="A closer look at projects across mobile development, AI, and assistive technology."
        />
      </Reveal>

      {flagship ? (
        <Reveal className="mt-10">
          <ProjectCard project={flagship} variant="flagship" showFeaturedBadge />
        </Reveal>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-fg-muted">
          Project case studies are being verified and will appear here once ready.
        </div>
      )}

      {secondary.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {secondary.map((project, index) => (
            <Reveal key={project.slug} delay={100 + index * 80} className="h-full">
              <ProjectCard project={project} variant="default" />
            </Reveal>
          ))}
        </div>
      ) : null}

      <Reveal className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-sm text-fg-muted">
            {featured.length > 0
              ? `Showing ${featured.length} featured ${
                  featured.length === 1 ? "project" : "projects"
                } from a collection of ${totalProjects}.`
              : `Browse the full collection of ${totalProjects} projects.`}
          </p>
          <Button
            asChild
            className="group rounded-full"
            data-magnetic=""
            data-magnetic-strength="0.18"
          >
            <Link href="/projects">
              View all projects
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.9}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
