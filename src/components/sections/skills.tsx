import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@content/skills";

const groups = skillGroups.filter((group) => group.items.length > 0);

export function SkillsSection() {
  return (
    <Section id="skills" titleId="skills-title" className="bg-surface/50">
      <Reveal>
        <SectionHeading
          index="04"
          eyebrow="Skills"
          titleId="skills-title"
          title="Tools I use and keep learning."
          description="Only skills I can explain and demonstrate are listed here."
        />
      </Reveal>

      {groups.length > 0 ? (
        <Reveal className="mt-10">
          <dl className="divide-y divide-border border-y border-border">
            {groups.map((group, index) => (
              <div
                key={group.category}
                className="grid gap-4 py-7 md:grid-cols-12 md:items-start md:gap-8"
              >
                <dt className="md:col-span-4">
                  <span className="font-mono text-[0.625rem] tracking-[0.14em] text-fg-muted uppercase">
                    {String(index + 1).padStart(2, "0")} / Skills
                  </span>
                  <span className="mt-2 block font-heading text-xl font-semibold tracking-[-0.015em] text-fg">
                    {group.category}
                  </span>
                  {group.description ? (
                    <span className="mt-2 block text-sm leading-relaxed text-fg-muted">
                      {group.description}
                    </span>
                  ) : null}
                </dt>
                <dd className="md:col-span-8">
                  <ul aria-label={`${group.category} skills`} className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="inline-flex min-h-9 items-center rounded-full border border-border bg-bg px-4 font-mono text-xs tracking-[0.02em] text-fg">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-fg-muted">This list grows as I verify each skill.</p>
        </Reveal>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-fg-muted">
          Skills are being verified and will be listed here once confirmed.
        </p>
      )}
    </Section>
  );
}
