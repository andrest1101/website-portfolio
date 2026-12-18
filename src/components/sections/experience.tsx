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
    <Section id="experience" titleId="experience-title">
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
        <Reveal className="mt-10 max-w-3xl">
          <ol className="space-y-0">
            {experience.map((entry, index) => (
              <li key={entry.title} className="relative pb-10 pl-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-0 size-3.5 rounded-full border-2 border-accent bg-bg"
                />
                {index < experience.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-6 bottom-0 left-[6px] w-px bg-border"
                  />
                ) : null}

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <Badge variant="outline" className="tracking-[0.02em] normal-case">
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
                  <div className="mt-4">
                    <p className="eyebrow">Contributions</p>
                    <ul className="mt-2 space-y-1.5 text-[0.9375rem] leading-relaxed text-fg">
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
                  <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">
                    {entry.technologies.map((technology) => (
                      <li key={technology}>
                        <Badge variant="default" className="tracking-[0.02em] normal-case">
                          {technology}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </Reveal>
      )}
    </Section>
  );
}
