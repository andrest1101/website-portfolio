import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { FigmaProjectVisual } from "@/components/design/figma-project-visual";
import { Button } from "@/components/ui/button";
import { LocalizedLink } from "@/components/ui/localized-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDesignWorks, getFeaturedDesignWorks } from "@content/design";
import { toLocale } from "@/i18n/routing";

type DesignTeaserProps = {
  index: string;
};

/**
 * Homepage preview of the design collection: one pick from each category
 * (SOLIDWORKS, AutoCAD, a Figma album, and a poster) plus a link to the full
 * /design gallery.
 */
export async function DesignTeaser({ index }: DesignTeaserProps) {
  const t = await getTranslations("DesignTeaser");
  const tCategories = await getTranslations("DesignCategories");
  const locale = toLocale(await getLocale());
  const works = getDesignWorks(locale);
  const featured = getFeaturedDesignWorks(locale);

  if (works.length === 0) {
    return null;
  }

  const picks = featured.length > 0 ? featured : works.slice(0, 4);

  return (
    <Section id="design" titleId="design-title">
      <Reveal>
        <SectionHeading
          index={index}
          eyebrow={t("eyebrow")}
          titleId="design-title"
          title={t("title")}
          description={t("description")}
        />
      </Reveal>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {picks.map((work, position) => (
          <li
            key={work.id}
            data-reveal=""
            data-reveal-variant="zoom"
            data-reveal-delay={position > 0 ? position * 70 : undefined}
          >
            <LocalizedLink
              href="/design"
              aria-label={
                work.kind === "figma" ? t("openFigmaLabel", { title: work.title }) : t("openLabel")
              }
              data-tilt=""
              data-tilt-strength="1.2"
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-2 transition-colors duration-300 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {work.kind === "figma" ? (
                <FigmaProjectVisual project={work} sizes="(min-width: 1024px) 12vw, 24vw" />
              ) : (
                <Image
                  src={work.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  unoptimized
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-md border border-border bg-bg/85 px-1.5 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.1em] text-fg-muted uppercase backdrop-blur"
              >
                {tCategories(work.category)}
              </span>
            </LocalizedLink>
          </li>
        ))}
      </ul>

      <Reveal className="mt-8">
        <Button
          asChild
          variant="secondary"
          className="group rounded-full"
          data-magnetic=""
          data-magnetic-strength="0.18"
        >
          <LocalizedLink href="/design">
            {t("cta", { count: works.length })}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </LocalizedLink>
        </Button>
      </Reveal>
    </Section>
  );
}
