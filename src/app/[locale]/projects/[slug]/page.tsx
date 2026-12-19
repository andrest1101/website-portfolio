import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageTransition } from "@/components/layout/page-transition";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { routing, toLocale } from "@/i18n/routing";
import { getAllProjects, getProjectBySlug, getRelatedProjects } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

// The case study needs the slug high in the tree, so this route is allowed to
// block instead of pretending to have a shared instant shell.
export const instant = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllProjects(locale).map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const current = toLocale(locale);
  const project = getProjectBySlug(slug, current);

  if (!project) {
    const t = await getTranslations({ locale: current, namespace: "CaseStudy" });

    return {
      title: t("notFoundTitle"),
      description: t("notFoundDescription"),
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
    locale: current,
  });
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  const current = toLocale(locale);
  const project = getProjectBySlug(slug, current);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project.slug, current, 2);

  return (
    <PageTransition>
      <ProjectCaseStudy project={project} relatedProjects={relatedProjects} />
    </PageTransition>
  );
}
