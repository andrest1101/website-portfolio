import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PageTransition } from "@/components/layout/page-transition";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { toLocale } from "@/i18n/routing";
import { getAllProjects, getProjectCategories } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  const current = toLocale(locale);
  const t = await getTranslations({ locale: current, namespace: "ProjectsPage" });

  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/projects",
    locale: current,
  });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  const current = toLocale(locale);
  const t = await getTranslations("ProjectsPage");
  const projects = getAllProjects(current);
  const categories = getProjectCategories(projects);

  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-border bg-surface/40">
          <div
            aria-hidden="true"
            className="technical-grid pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 [mask-image:linear-gradient(to_left,black,transparent_85%)] opacity-60 lg:block"
          />
          <Container className="relative py-14 md:py-20">
            <div className="max-w-3xl">
              <p className="eyebrow">{t("eyebrow")}</p>
              <h1 className="type-hero mt-4 sm:text-[clamp(2.75rem,6vw,4.5rem)]">{t("title")}</h1>
              <p className="type-lead measure mt-5">{t("description")}</p>
            </div>
          </Container>
        </section>

        <section aria-labelledby="project-collection-title" className="py-12 md:py-16">
          <Container>
            <Reveal>
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">{t("browse")}</p>
                  <h2 id="project-collection-title" className="type-h3 mt-2 text-fg">
                    {t("allProjects")}
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-fg-muted">
                  {t("collectionNote")}
                </p>
              </div>

              <ProjectsExplorer projects={projects} categories={categories} />
            </Reveal>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
