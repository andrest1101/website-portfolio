import { GraduationCap, MapPin, Target } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { getContent } from "@content/index";
import { toLocale } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export async function AboutSection() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("About");
  const { profile, education } = getContent(locale);
  const focusItems = profile.currentFocus;
  const personalFacts = profile.personalFacts ?? [];
  const bioParagraphs = profile.extendedBio ?? profile.bio;
  const aboutPhoto = profile.photoAbout ?? profile.photo;

  return (
    <Section id="about" titleId="about-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-32 size-[22rem] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--accent)_16%,transparent),transparent_68%)]"
      />

      <Reveal>
        <SectionHeading
          index="01"
          eyebrow={t("eyebrow")}
          titleId="about-title"
          title={t("title")}
        />
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-10 lg:col-span-7">
          <Reveal variant="left">
            <div className="space-y-4">
              {bioParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? "type-body text-fg" : "type-body text-fg-muted"}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {personalFacts.length > 0 ? (
            <Reveal variant="left" delay={80}>
              <div>
                <p className="eyebrow">{t("beyondCode")}</p>
                <ul className="mt-4 grid gap-2.5 text-base text-fg-muted sm:grid-cols-2">
                  {personalFacts.map((fact) => (
                    <li key={fact} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}

          <Reveal variant="left" delay={140}>
            <div>
              <p className="eyebrow">{t("interests")}</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("interestsLabel")}>
                {profile.interests.map((interest) => (
                  <li key={interest}>
                    <Badge
                      variant="outline"
                      className="px-3 py-1.5 text-xs tracking-[0.01em] normal-case transition-colors duration-300 hover:border-accent/40 hover:text-fg"
                    >
                      {interest}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal variant="right" delay={140} className="lg:col-span-5">
          <div
            data-tilt=""
            data-tilt-strength="2.5"
            className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface"
          >
            {aboutPhoto ? (
              <div className="sheen portrait-stage relative aspect-[16/10] overflow-hidden border-b border-border">
                {profile.photoAbout ? null : (
                  <>
                    <div
                      aria-hidden="true"
                      className="technical-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)] opacity-25"
                    />
                    <div
                      aria-hidden="true"
                      className="portrait-glow absolute top-[38%] left-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                    />
                  </>
                )}
                <Image
                  src={aboutPhoto.src}
                  alt={aboutPhoto.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  quality={90}
                  className="object-cover object-[center_40%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {profile.availability ? (
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-bg/90 px-3 py-1.5 font-mono text-[0.5625rem] leading-none tracking-[0.1em] text-fg uppercase backdrop-blur">
                    <span aria-hidden="true" className="relative flex size-1.5">
                      <span className="pulse-dot absolute inline-flex size-1.5 rounded-full bg-accent" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                    </span>
                    {t("openToOpportunities")}
                  </span>
                ) : null}
              </div>
            ) : null}

            <div className="relative p-6 sm:p-7">
              <p className="eyebrow">{t("atAGlance")}</p>

              <dl className="mt-6 space-y-6">
                <div>
                  <dt className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-fg-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent-strong"
                    >
                      <MapPin className="size-[18px]" strokeWidth={1.9} />
                    </span>
                    <span className="eyebrow">{t("location")}</span>
                  </dt>
                  <dd className="mt-3 pl-[3.25rem] text-[0.9375rem] leading-relaxed text-fg">
                    {profile.location}
                  </dd>
                </div>

                {education.map((entry) => (
                  <div key={`${entry.institution}-${entry.program}`}>
                    <dt className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-fg-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent-strong"
                      >
                        <GraduationCap className="size-[18px]" strokeWidth={1.9} />
                      </span>
                      <span className="eyebrow">{t("education")}</span>
                    </dt>
                    <dd className="mt-3 pl-[3.25rem] text-[0.9375rem] leading-relaxed text-fg">
                      <span className="block font-medium">{entry.program}</span>
                      <span className="mt-0.5 block text-fg-muted">
                        {entry.institution}
                        {entry.period ? ` · ${entry.period}` : ""}
                      </span>
                    </dd>
                  </div>
                ))}

                <div>
                  <dt className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-fg-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent-strong"
                    >
                      <Target className="size-[18px]" strokeWidth={1.9} />
                    </span>
                    <span className="eyebrow">{t("currentFocus")}</span>
                  </dt>
                  <dd className="mt-3 pl-[3.25rem]">
                    <ul className="space-y-1.5 text-[0.9375rem] leading-relaxed text-fg">
                      {focusItems.map((focus) => (
                        <li key={focus} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          {focus}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
