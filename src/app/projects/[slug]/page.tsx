import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { PageTransition } from "@/components/layout/page-transition";
import { getAllProjects, getProjectBySlug, getRelatedProjects } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

// The case study needs the slug high in the tree, so this route is allowed to
// block instead of pretending to have a shared instant shell.
export const instant = false;

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
      description: "The requested project could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project.slug, 2);

  return (
    <PageTransition>
      <ProjectCaseStudy project={project} relatedProjects={relatedProjects} />
    </PageTransition>
  );
}
