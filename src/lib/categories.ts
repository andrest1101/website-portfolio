import type { ProjectCategory } from "@/types/content";

/**
 * Project categories stay as canonical English keys in content and URLs.
 * This maps them to message keys for display in either language.
 */
const CATEGORY_MESSAGE_KEYS: Record<ProjectCategory, string> = {
  Mobile: "mobile",
  AI: "ai",
  Health: "health",
  Education: "education",
  "Assistive Technology": "assistiveTechnology",
  IoT: "iot",
  Web: "web",
  Finance: "finance",
  Accessibility: "accessibility",
};

export function categoryMessageKey(category: ProjectCategory): string {
  return CATEGORY_MESSAGE_KEYS[category];
}
