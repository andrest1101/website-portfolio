import type { SiteContent } from "@/types/content";

import { certificates } from "./certificates";
import { education } from "./education";
import { experience } from "./experience";
import { profile } from "./profile";
import { projects } from "./projects";
import { skillGroups } from "./skills";
import { socialLinks } from "./socials";

export const enContent = {
  profile,
  projects,
  experience,
  skills: skillGroups,
  certificates,
  education,
  socials: socialLinks,
} satisfies SiteContent;
