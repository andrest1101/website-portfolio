import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { LocalizedLink } from "@/components/ui/localized-link";
import { toLocale } from "@/i18n/routing";
import { getAllProjects, getFeaturedProjects } from "@/lib/content";

export async function FeaturedProjects() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("FeaturedProjects");
  const featured = getFeaturedProjects(locale, 3);
  const totalProjects = getAllProjects(locale).length;
  const flagship = featured.find((project) => project.cover !== undefined) ?? featured[0];
  const secondary = flagship ? featured.filter((project) => project.slug !== flagship.slug) : [];

  return (
    <Section id="projects" titleId="projects-title" className="bg-surface/50">
      <Reveal>
        <SectionHeading
          index="02"
          eyebrow={t("eyebrow")}
          titleId="projects-title"
          title={t("title")}
          description={t("description")}
        />
      </Reveal>

      {flagship ? (
        <Reveal className="mt-10">
          <ProjectCard project={flagship} variant="flagship" showFeaturedBadge />
        </Reveal>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-fg-muted">
          {t("empty")}
        </div>
      )}

      {secondary.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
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
              ? t("showing", { count: featured.length, total: totalProjects })
              : t("browseAll", { total: totalProjects })}
          </p>
          <Button
            asChild
            className="group rounded-full"
            data-magnetic=""
            data-magnetic-strength="0.18"
          >
            <LocalizedLink href="/projects">
              {t("viewAll")}
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.9}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </LocalizedLink>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
