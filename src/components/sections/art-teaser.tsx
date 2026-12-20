import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { LocalizedLink } from "@/components/ui/localized-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { artworks, featuredArtworks } from "@content/art";

type ArtTeaserProps = {
  index: string;
};

/**
 * Homepage preview of the hand-drawn gallery: the owner's favourite pieces
 * plus a link to the full /art page.
 */
export async function ArtTeaser({ index }: ArtTeaserProps) {
  const t = await getTranslations("ArtTeaser");

  return (
    <Section id="art-preview" titleId="art-preview-title">
      <Reveal>
        <SectionHeading
          index={index}
          eyebrow={t("eyebrow")}
          titleId="art-preview-title"
          title={t("title")}
          description={t("description")}
        />
      </Reveal>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {featuredArtworks.map((artwork, position) => (
          <li
            key={artwork.src}
            data-reveal=""
            data-reveal-variant="zoom"
            data-reveal-delay={position > 0 ? position * 70 : undefined}
          >
            <LocalizedLink
              href="/art"
              aria-label={t("openLabel")}
              data-tilt=""
              data-tilt-strength="1.2"
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface-2 transition-colors duration-300 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Image
                src={artwork.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                quality={90}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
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
          <LocalizedLink href="/art">
            {t("cta", { count: artworks.length })}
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
