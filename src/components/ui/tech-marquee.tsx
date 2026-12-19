import { skillGroups } from "@content/skills";

const MARQUEE_CATEGORIES = [
  "Programming Languages",
  "Mobile Development",
  "Frontend Development",
  "Backend Development",
  "Database and Cloud",
  "Tools and Workflow",
] as const;

function getToolkitItems(): string[] {
  const items: string[] = [];

  for (const group of skillGroups) {
    if (!(MARQUEE_CATEGORIES as readonly string[]).includes(group.category)) {
      continue;
    }

    for (const rawItem of group.items) {
      const item = rawItem.replace(/\s*\([^)]*\)\s*$/, "").trim();
      const words = item.split(/\s+/).filter(Boolean);

      // Keep the strip punchy: short tool names only.
      if (words.length === 0 || words.length > 3 || items.includes(item)) {
        continue;
      }

      items.push(item);
    }
  }

  return items;
}

/**
 * Continuous toolkit strip under the hero. The visual marquee is duplicated
 * and hidden from assistive technology; an accessible static list is provided
 * for screen readers. Animation pauses on hover/focus and under reduced motion.
 */
export function TechMarquee() {
  const items = getToolkitItems();

  if (items.length === 0) {
    return null;
  }

  const track = (duplicate: boolean) => (
    <ul
      aria-hidden={duplicate ? true : undefined}
      className="marquee-track flex shrink-0 items-center"
    >
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-5 font-heading text-lg font-semibold tracking-[-0.02em] text-fg/80 sm:px-7 sm:text-2xl">
            {item}
          </span>
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent" />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Technology toolkit"
      className="relative overflow-hidden border-y border-border bg-surface/70"
    >
      <div className="sr-only">
        <h2>Technology toolkit</h2>
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div
        aria-hidden="true"
        className="marquee pointer-events-none relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] py-4 sm:py-5"
      >
        <div className="flex w-max">
          {track(false)}
          {track(true)}
        </div>
      </div>
    </section>
  );
}
