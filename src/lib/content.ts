import { certificates } from "@content/certificates";
import { profile } from "@content/profile";
import { projects } from "@content/projects";
import { socialLinks } from "@content/socials";
import {
  PROJECT_CATEGORIES,
  type Certificate,
  type Profile,
  type Project,
  type ProjectCategory,
  type SocialLink,
} from "@/types/content";

/** All published projects in content order. */
export function getAllProjects(): readonly Project[] {
  return projects;
}

/** Featured projects, capped to keep the homepage focused. */
export function getFeaturedProjects(limit = 3): Project[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

/** Look up a single project by its URL slug. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Project categories that are actually used by published projects. */
export function getProjectCategories(
  projectList: readonly Project[] = projects,
): ProjectCategory[] {
  const used = new Set<ProjectCategory>();
  for (const project of projectList) {
    for (const category of project.categories) {
      used.add(category);
    }
  }

  return PROJECT_CATEGORIES.filter((category) => used.has(category));
}

/** Filter projects by category, or return the full list for "all". */
export function filterProjectsByCategory(
  projectList: readonly Project[],
  category: ProjectCategory | "all",
): Project[] {
  if (category === "all") {
    return [...projectList];
  }

  return projectList.filter((project) => project.categories.includes(category));
}

/** Other projects to show at the end of a case study, preferring shared categories. */
export function getRelatedProjects(slug: string, limit = 2): Project[] {
  const current = getProjectBySlug(slug);

  if (!current) {
    return [];
  }

  return projects
    .filter((project) => project.slug !== slug)
    .map((project, index) => ({
      project,
      index,
      shared: project.categories.filter((category) => current.categories.includes(category)).length,
    }))
    .sort((a, b) => b.shared - a.shared || a.index - b.index)
    .slice(0, limit)
    .map(({ project }) => project);
}

/** Only allow absolute http(s) links so broken or unsafe links are never rendered. */
export function getSafeExternalUrl(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return undefined;
    }

    return url.toString();
  } catch {
    return undefined;
  }
}

/**
 * Resolve a verified social link to a safe href. Email links use `mailto:`,
 * every other platform must be an absolute http(s) URL.
 */
export function getSafeSocialHref(link: SocialLink): string | undefined {
  if (link.platform === "email") {
    const href = link.href.startsWith("mailto:") ? link.href : `mailto:${link.href}`;
    return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(href) ? href : undefined;
  }

  return getSafeExternalUrl(link.href);
}

/** Verified social profiles with a valid href. */
export function getVerifiedSocialLinks(): SocialLink[] {
  return socialLinks.filter((link) => getSafeSocialHref(link) !== undefined);
}

/** Format a `YYYY-MM` or `YYYY-MM-DD` issue date without timezone drift. */
export function formatCertificateDate(value: string): string {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value);

  if (!match) {
    return value;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3] ?? "1");
  const date = new Date(Date.UTC(year, month - 1, day));

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Verified certificates only. */
export function getVerifiedCertificates(): Certificate[] {
  return certificates;
}

export function hasVerifiedCertificates(): boolean {
  return certificates.length > 0;
}

export type ProjectLinkItem = {
  kind: "repository" | "live" | "demo";
  label: string;
  href: string;
};

/** Verified project links with safe, absolute destinations. */
export function getProjectLinks(project: Project): ProjectLinkItem[] {
  const entries: Array<[ProjectLinkItem["kind"], string, string | undefined]> = [
    ["repository", "Repository", project.links.repository],
    ...(project.links.extra ?? []).map((link): [ProjectLinkItem["kind"], string, string] => [
      "repository",
      link.label,
      link.href,
    ]),
    ["live", "Live demo", project.links.live],
    ["demo", "Demo video", project.links.demo],
  ];

  return entries.flatMap(([kind, label, value]) => {
    const href = getSafeExternalUrl(value);
    return href ? [{ kind, label, href }] : [];
  });
}

/** Zero-based position of a project in the published collection. */
export function getProjectIndex(slug: string): number {
  const index = projects.findIndex((project) => project.slug === slug);
  return index === -1 ? 0 : index;
}

export type ContactEmail = {
  address: string;
  href: string;
};

/** Publish the email only when a syntactically valid address is configured. */
export function getContactEmail(profileData: Profile = profile): ContactEmail | undefined {
  const address = profileData.email?.trim();

  if (!address || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
    return undefined;
  }

  return {
    address,
    href: `mailto:${address}`,
  };
}
