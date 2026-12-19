import { getLocale, getTranslations } from "next-intl/server";

import { getContent } from "@content/index";
import { toLocale } from "@/i18n/routing";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export async function SkillsSection() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("Skills");
  const groups = getContent(locale).skills.filter((group) => group.items.length > 0);

  return (
    <Section id="skills" titleId="skills-title" className="relative overflow-hidden bg-surface/50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-0 size-[24rem] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--accent)_14%,transparent),transparent_68%)]"
      />

      <Reveal>
        <SectionHeading
          index="04"
          eyebrow={t("eyebrow")}
          titleId="skills-title"
          title={t("title")}
          description={t("description")}
        />
      </Reveal>

      {groups.length > 0 ? (
        <>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2" aria-label={t("groupsLabel")}>
            {groups.map((group, index) => (
              <li key={group.category} className="h-full">
                <Reveal delay={index * 65} className="h-full">
                  <article
                    data-tilt=""
                    data-tilt-strength="2"
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-[0.625rem] tracking-[0.14em] text-fg-muted uppercase">
                          {String(index + 1).padStart(2, "0")} / {t("groupLabel")}
                        </span>
                        <h3 className="mt-2 font-heading text-xl font-semibold tracking-[-0.015em] text-fg">
                          {group.category}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="shrink-0 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.06em] text-fg-muted tabular-nums"
                      >
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="mt-5">
                      <ul
                        aria-label={t("itemsLabel", { category: group.category })}
                        className="flex flex-wrap gap-2"
                      >
                        {group.items.map((item) => (
                          <li key={item}>
                            <span className="inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-3.5 font-mono text-[0.6875rem] tracking-[0.02em] text-fg transition-[color,background-color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-fg hover:shadow-[0_12px_28px_-18px_var(--accent)] sm:text-xs">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={120}>
            <p className="mt-6 text-sm text-fg-muted">{t("growing")}</p>
          </Reveal>
        </>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-fg-muted">
          {t("empty")}
        </p>
      )}
    </Section>
  );
}
