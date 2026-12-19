import { ArrowRight, Check, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FlipText } from "@/components/ui/flip-text";
import { Reveal } from "@/components/ui/reveal";
import { getProjectIndex, getProjectLinks } from "@/lib/content";
import type { Project, ProjectStage } from "@/types/content";

import { ProjectCard } from "./project-card";
import { ProjectCover } from "./project-cover";
import { ProjectLinks } from "./project-links";
import { ProjectStatusLabel } from "./project-status";

const stageLabels: Record<ProjectStage, string> = {
  planned: "Planned",
  "in-development": "In development",
  completed: "Completed",
};

type StorySectionData = {
  id: string;
  eyebrow: string;
  title: string;
  content: ReactNode;
};

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg sm:text-base">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StorySection({ index, section }: { index: string; section: StorySectionData }) {
  const headingId = `project-section-${section.id}-title`;

  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="scroll-mt-24 border-t border-border py-10 first:border-t-0 first:pt-0 md:py-12"
    >
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="eyebrow text-accent-strong">{index}</span>
              <span aria-hidden="true" className="h-px w-6 bg-border" />
              <span className="eyebrow">{section.eyebrow}</span>
            </div>
            <h2 id={headingId} className="type-h3 mt-4 text-fg">
              <FlipText text={section.title} stagger={18} />
            </h2>
          </Reveal>
        </div>
        <Reveal delay={90} className="min-w-0 lg:col-span-8">
          <div>{section.content}</div>
        </Reveal>
      </div>
    </section>
  );
}

type ProjectCaseStudyProps = {
  project: Project;
  relatedProjects: readonly Project[];
};

/**
 * Shared, data-driven case-study template. Every narrative section is derived
 * from verified project fields and omitted when the field is absent. Planned
 * or potential capabilities are labelled separately from verified features.
 */
export function ProjectCaseStudy({ project, relatedProjects }: ProjectCaseStudyProps) {
  const index = getProjectIndex(project.slug);
  const links = getProjectLinks(project);
  const status = project.status;
  const features = project.features ?? [];
  const plannedFeatures = project.plannedFeatures ?? [];
  const gallery = project.gallery ?? [];
  const results = project.results ?? [];
  const metaItems = [
    project.role ? { label: "Role", value: project.role } : null,
    project.period ? { label: "Period", value: project.period } : null,
    status ? { label: "Status", value: status.label } : null,
    project.categories.length > 0
      ? { label: "Categories", value: project.categories.join(" / ") }
      : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  const sections: StorySectionData[] = [];

  if (project.overview) {
    sections.push({
      id: "overview",
      eyebrow: "Project Overview",
      title: "What the project is",
      content: <p className="type-body measure text-fg">{project.overview}</p>,
    });
  }

  if (project.problem) {
    sections.push({
      id: "problem",
      eyebrow: "Problem",
      title: "The problem it addresses",
      content: <p className="type-body measure text-fg">{project.problem}</p>,
    });
  }

  if (project.motivation) {
    sections.push({
      id: "motivation",
      eyebrow: "Motivation",
      title: "Motivation and objectives",
      content: <p className="type-body measure text-fg">{project.motivation}</p>,
    });
  }

  if (project.solution) {
    sections.push({
      id: "solution",
      eyebrow: "Proposed Solution",
      title: "The proposed solution",
      content: <p className="type-body measure text-fg">{project.solution}</p>,
    });
  }

  if (features.length > 0) {
    sections.push({
      id: "features",
      eyebrow: "Key Features",
      title: "Verified capabilities",
      content: (
        <ul className="grid gap-3 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-[0.9375rem] leading-relaxed text-fg"
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent-strong"
                strokeWidth={2}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (plannedFeatures.length > 0) {
    sections.push({
      id: "planned-features",
      eyebrow: "Potential Features",
      title: "Planned and potential capabilities",
      content: (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-5 sm:p-6">
          <div className="flex gap-3">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-accent-strong"
              strokeWidth={1.9}
            />
            <p className="text-sm leading-relaxed text-fg-muted">
              These capabilities are recorded as potential or planned features. They are not yet
              verified as implemented, tested, or deployed.
            </p>
          </div>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {plannedFeatures.map((feature) => (
              <li key={feature} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 border border-fg-muted"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    });
  }

  if (project.role || (project.contributions && project.contributions.length > 0)) {
    sections.push({
      id: "contributions",
      eyebrow: "Personal Role",
      title: "My contribution",
      content: (
        <div className="space-y-4">
          {project.role ? <p className="type-body measure text-fg">{project.role}</p> : null}
          {project.contributions && project.contributions.length > 0 ? (
            <BulletList items={project.contributions} />
          ) : null}
        </div>
      ),
    });
  }

  if (project.stack.length > 0) {
    sections.push({
      id: "stack",
      eyebrow: "Technology Stack",
      title: "Tools and technologies",
      content: (
        <ul aria-label={`${project.title} technology stack`} className="flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <li key={technology}>
              <Badge
                variant="outline"
                className="min-h-8 px-3 py-1.5 text-xs tracking-[0.01em] normal-case"
              >
                {technology}
              </Badge>
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (project.architecture) {
    sections.push({
      id: "architecture",
      eyebrow: "Technical Implementation",
      title: "Architecture and implementation",
      content: <p className="type-body measure text-fg">{project.architecture}</p>,
    });
  }

  if (project.challenges && project.challenges.length > 0) {
    sections.push({
      id: "challenges",
      eyebrow: "Challenges",
      title: "Challenges and decisions",
      content: (
        <ol className="space-y-5">
          {project.challenges.map((item, challengeIndex) => (
            <li
              key={`${item.challenge}-${challengeIndex}`}
              className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
            >
              <p className="eyebrow">Challenge {String(challengeIndex + 1).padStart(2, "0")}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg sm:text-base">
                {item.challenge}
              </p>
              <p className="eyebrow mt-4">Approach</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted sm:text-base">
                {item.solution}
              </p>
            </li>
          ))}
        </ol>
      ),
    });
  }

  if (project.developmentProcess && project.developmentProcess.length > 0) {
    sections.push({
      id: "development-process",
      eyebrow: "Development Process",
      title: "How it was developed",
      content: (
        <ol className="space-y-4">
          {project.developmentProcess.map((step, stepIndex) => (
            <li key={`${step}-${stepIndex}`} className="flex gap-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-surface font-mono text-[0.6875rem] text-fg-muted">
                {String(stepIndex + 1).padStart(2, "0")}
              </span>
              <p className="pt-1 text-[0.9375rem] leading-relaxed text-fg sm:text-base">{step}</p>
            </li>
          ))}
        </ol>
      ),
    });
  }

  if (results.length > 0 || status) {
    sections.push({
      id: "results",
      eyebrow: "Results & Status",
      title: "Where the project stands",
      content: (
        <div className="space-y-4">
          {results.length > 0 ? <BulletList items={results} /> : null}
          {status ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-border bg-surface px-5 py-4">
              <span className="eyebrow">Current status</span>
              <ProjectStatusLabel status={status} />
              <span className="text-sm text-fg-muted sm:ml-auto">{stageLabels[status.stage]}</span>
            </div>
          ) : null}
        </div>
      ),
    });
  }

  if (gallery.length > 0) {
    sections.push({
      id: "gallery",
      eyebrow: "Visual Documentation",
      title: "Screenshots and visuals",
      content: (
        <ul className="grid gap-4 sm:grid-cols-2">
          {gallery.map((image) => (
            <li
              key={image.src}
              className="overflow-hidden rounded-2xl border border-border bg-surface-2"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 48vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (links.length > 0) {
    sections.push({
      id: "links",
      eyebrow: "Project Links",
      title: "Explore the work",
      content: <ProjectLinks project={project} />,
    });
  }

  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <div className="relative overflow-hidden border-b border-border bg-surface/40">
        <div
          aria-hidden="true"
          className="technical-grid pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 [mask-image:linear-gradient(to_left,black,transparent_85%)] opacity-50 lg:block"
        />

        <Container className="relative py-8 md:py-12">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-fg-muted transition-colors duration-200 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <ArrowRight aria-hidden="true" className="size-4 rotate-180" strokeWidth={1.9} />
            All projects
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14">
            <div className="min-w-0">
              {project.categories.length > 0 ? (
                <ul
                  aria-label="Project categories"
                  className="hero-lift flex flex-wrap gap-2"
                  style={{ animationDelay: "60ms" }}
                >
                  {project.categories.map((category) => (
                    <li key={category}>
                      <Badge variant="outline" className="tracking-[0.02em] normal-case">
                        {category}
                      </Badge>
                    </li>
                  ))}
                </ul>
              ) : null}

              <h1
                id="project-title"
                className="type-hero hero-lift mt-5 break-words sm:text-[clamp(2.75rem,6vw,4.5rem)]"
                style={{ animationDelay: "140ms" }}
              >
                {project.title}
              </h1>
              <p className="type-lead measure hero-lift mt-5" style={{ animationDelay: "220ms" }}>
                {project.summary}
              </p>

              {status ? (
                <div className="hero-lift mt-6" style={{ animationDelay: "300ms" }}>
                  <ProjectStatusLabel status={status} />
                </div>
              ) : null}
            </div>

            <ProjectCover
              project={project}
              index={index}
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="group aspect-[16/9] rounded-2xl border border-border"
            />
          </div>

          {metaItems.length > 0 ? (
            <dl
              className="hero-lift mt-10 flex flex-wrap gap-4"
              style={{ animationDelay: "380ms" }}
            >
              {metaItems.map((item) => (
                <div
                  key={item.label}
                  className="min-w-[11rem] flex-1 rounded-2xl border border-border bg-surface px-5 py-4"
                >
                  <dt className="eyebrow">{item.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-fg">{item.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Container>
      </div>

      {sections.length > 0 ? (
        <div className="py-12 md:py-16">
          <Container>
            <div>
              {sections.map((section, sectionIndex) => (
                <StorySection
                  key={section.id}
                  index={String(sectionIndex + 1).padStart(2, "0")}
                  section={section}
                />
              ))}
            </div>
          </Container>
        </div>
      ) : null}

      {relatedProjects.length > 0 ? (
        <section
          aria-labelledby="related-projects-title"
          className="border-t border-border bg-surface/50 py-14 md:py-20"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Continue exploring</p>
                <h2
                  id="related-projects-title"
                  className="type-h2 mt-3 text-[clamp(1.75rem,3vw,2.25rem)]"
                >
                  <FlipText text="Related projects" stagger={20} />
                </h2>
              </div>
              <Button asChild variant="secondary" className="rounded-full">
                <Link href="/projects">
                  All projects
                  <ArrowRight aria-hidden="true" strokeWidth={1.9} />
                </Link>
              </Button>
            </div>

            <Reveal className="mt-8">
              <ul className="grid gap-6 md:grid-cols-2">
                {relatedProjects.map((related) => (
                  <li key={related.slug} className="h-full">
                    <ProjectCard
                      project={related}
                      variant="default"
                      showFeaturedBadge
                      showCategories
                      headingLevel="h3"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      ) : null}
    </main>
  );
}
