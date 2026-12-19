import { GraduationCap, MapPin, Target } from "lucide-react";

import { education } from "@content/education";
import { profile } from "@content/profile";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const focusItems = profile.currentFocus;
const personalFacts = profile.personalFacts ?? [];

export function AboutSection() {
  return (
    <Section id="about" titleId="about-title">
      <Reveal>
        <SectionHeading
          index="01"
          eyebrow="About"
          titleId="about-title"
          title="Engineering discipline, product curiosity."
        />
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <div className="space-y-4">
            {profile.bio.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? "type-body text-fg" : "type-body text-fg-muted"}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {personalFacts.length > 0 ? (
            <div className="mt-8">
              <p className="eyebrow">Beyond the code</p>
              <ul className="mt-3 space-y-2 text-base text-fg-muted">
                {personalFacts.map((fact) => (
                  <li key={fact} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-8">
            <p className="eyebrow">Interests</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Personal interests">
              {profile.interests.map((interest) => (
                <li key={interest}>
                  <Badge
                    variant="outline"
                    className="px-3 py-1.5 text-xs tracking-[0.01em] normal-case"
                  >
                    {interest}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-border bg-surface p-6 sm:p-7">
            <p className="eyebrow">At a glance</p>

            <dl className="mt-6 space-y-6">
              <div>
                <dt className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-fg-muted"
                  >
                    <MapPin className="size-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="eyebrow">Location</span>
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
                      className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-fg-muted"
                    >
                      <GraduationCap className="size-[18px]" strokeWidth={1.9} />
                    </span>
                    <span className="eyebrow">Education</span>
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
                    className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-fg-muted"
                  >
                    <Target className="size-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="eyebrow">Current focus</span>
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
        </Reveal>
      </div>
    </Section>
  );
}
