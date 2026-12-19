import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@content/experience";
import type { ExperienceType } from "@/types/content";

const experienceTypeLabels: Record<ExperienceType, string> = {
  academic: "Academic",
  organization: "Organization",
  internship: "Internship",
  competition: "Competition",
  research: "Research",
  freelance: "Freelance",
  "collaborative-project": "Collaborative student project",
  other: "Activity",
};

export function ExperienceSection() {
  return (
    <Section id="experience" titleId="experience-title" className="relative overflow-hidden">
      <Reveal>
        <SectionHeading
          index="03"
          eyebrow="Experience"
          titleId="experience-title"
          title="Learning through collaborative work."
          description="Academic projects and team-based engineering work, presented with only the details that are confirmed."
        />
      </Reveal>

      {experience.length === 0 ? (
        <p className="mt-10 max-w-3xl rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-fg-muted">
          Experience details are being verified and will be added here once confirmed.
        </p>
      ) : (
        <ol className="relative mt-10 space-y-7">
          {experience.map((entry, index) => {
            const isCollaborative = entry.type === "collaborative-project";
            const isLast = index === experience.length - 1;

            return (
              <li key={entry.title} className="group/timeline relative pl-8 sm:pl-10">
                <span
                  aria-hidden="true"
                  className={
                    isCollaborative
                      ? "pulse-dot absolute top-7 left-0 z-10 size-3.5 rounded-full border-2 border-accent bg-accent transition-transform duration-300 group-hover/timeline:scale-125"
                      : "absolute top-7 left-0 z-10 size-3.5 rounded-full border-2 border-accent bg-bg transition-transform duration-300 group-hover/timeline:scale-125 group-hover/timeline:bg-accent"
                  }
                />
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="timeline-line absolute top-10 -bottom-7 left-[6px] w-px bg-gradient-to-b from-accent/60 via-border to-border"
                  />
                ) : null}

                <Reveal delay={index * 70}>
                  <article
                    data-tilt=""
                    data-tilt-strength="2"
                    className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <Badge
                        variant={isCollaborative ? "accent" : "outline"}
                        className="tracking-[0.02em] normal-case"
                      >
                        {experienceTypeLabels[entry.type]}
                      </Badge>
                      {entry.period ? (
                        <span className="font-mono text-[0.6875rem] tracking-[0.1em] text-fg-muted uppercase">
                          {entry.period}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="type-h3 mt-3 text-fg">{entry.title}</h3>

                    {entry.role || entry.organization ? (
                      <p className="mt-1.5 text-sm text-fg-muted">
                        {[entry.role, entry.organization].filter(Boolean).join(" · ")}
                      </p>
                    ) : null}

                    <p className="type-body measure mt-3 text-fg-muted">{entry.description}</p>

                    {entry.contributions && entry.contributions.length > 0 ? (
                      <div className="mt-5">
                        <p className="eyebrow">Contributions</p>
                        <ul className="mt-2.5 grid gap-2 text-[0.9375rem] leading-relaxed text-fg sm:grid-cols-2">
                          {entry.contributions.map((contribution) => (
                            <li key={contribution} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                              />
                              {contribution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {entry.technologies && entry.technologies.length > 0 ? (
                      <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-1.5">
                        {entry.technologies.map((technology) => (
                          <li key={technology}>
                            <Badge
                              variant="default"
                              className="tracking-[0.02em] normal-case transition-colors duration-300 group-hover:bg-surface-2"
                            >
                              {technology}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      )}
    </Section>
  );
}
