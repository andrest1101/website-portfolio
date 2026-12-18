import type { SkillGroup } from "@/types/content";

/**
 * Skill groups from CONTENT.md.
 *
 * Only skills explicitly listed in CONTENT.md are included. The other
 * categories are marked `[NEEDS INPUT]` or "potential candidates" in the source
 * document and must be verified by the owner before being added here.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile Development",
    items: ["Flutter", "Dart"],
  },
];
