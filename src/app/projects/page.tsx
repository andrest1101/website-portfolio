import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { PageTransition } from "@/components/layout/page-transition";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getAllProjects, getProjectCategories } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore the complete collection of software, AI, mobile, and engineering projects by Andre Robert Silitonga.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getAllProjects();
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
              <p className="eyebrow">Project Collection</p>
              <h1 className="type-hero mt-4 sm:text-[clamp(2.75rem,6vw,4.5rem)]">
                Projects built to explore practical problems.
              </h1>
              <p className="type-lead measure mt-5">
                A complete view of the software, AI, mobile, and engineering projects I have been
                developing. Filter by category to see how the work overlaps.
              </p>
            </div>
          </Container>
        </section>

        <section aria-labelledby="project-collection-title" className="py-12 md:py-16">
          <Container>
            <Reveal>
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Browse</p>
                  <h2 id="project-collection-title" className="type-h3 mt-2 text-fg">
                    All projects
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-fg-muted">
                  Only verified project details are published. Case studies expand as the remaining
                  details are confirmed.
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
