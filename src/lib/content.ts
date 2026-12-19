import { getContent } from "@content/index";

import type { Locale } from "@/i18n/routing";
import {
  PROJECT_CATEGORIES,
  type Certificate,
  type Profile,
  type Project,
  type ProjectCategory,
  type SocialLink,
} from "@/types/content";

/** All published projects in content order for a locale. */
export function getAllProjects(locale: Locale): readonly Project[] {
  return getContent(locale).projects;
}

/** Featured projects, capped to keep the homepage focused. */
export function getFeaturedProjects(locale: Locale, limit = 3): Project[] {
  return getContent(locale)
    .projects.filter((project) => project.featured)
    .slice(0, limit);
}

/** Look up a single project by its URL slug. */
export function getProjectBySlug(slug: string, locale: Locale): Project | undefined {
  return getContent(locale).projects.find((project) => project.slug === slug);
}

/** Project categories that are actually used by published projects. */
export function getProjectCategories(projectList: readonly Project[]): ProjectCategory[] {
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
export function getRelatedProjects(slug: string, locale: Locale, limit = 2): Project[] {
  const content = getContent(locale);
  const current = content.projects.find((project) => project.slug === slug);

  if (!current) {
    return [];
  }

  return content.projects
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
export function getVerifiedSocialLinks(locale: Locale): SocialLink[] {
  return getContent(locale).socials.filter((link) => getSafeSocialHref(link) !== undefined);
}

/** Format a `YYYY-MM` or `YYYY-MM-DD` issue date without timezone drift. */
export function formatCertificateDate(value: string, locale: Locale): string {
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

  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Verified certificates only, grouped by issuer (Dicoding first, then Udemy, ...). */
export function getVerifiedCertificates(locale: Locale): Certificate[] {
  const groups = new Map<string, Certificate[]>();

  // Group by issuer in first-appearance order so each institution's
  // certificates stay together while the order inside a group is preserved.
  for (const certificate of getContent(locale).certificates) {
    const group = groups.get(certificate.issuer) ?? [];
    group.push(certificate);
    groups.set(certificate.issuer, group);
  }

  return [...groups.values()].flat();
}

export function hasVerifiedCertificates(locale: Locale): boolean {
  return getContent(locale).certificates.length > 0;
}

export type ProjectLinkItem = {
  kind: "repository" | "live" | "demo";
  label: string;
  href: string;
};

export type ProjectLinkLabels = {
  repository: string;
  live: string;
  demo: string;
};

const DEFAULT_PROJECT_LINK_LABELS: ProjectLinkLabels = {
  repository: "Repository",
  live: "Live demo",
  demo: "Demo video",
};

/** Verified project links with safe, absolute destinations. */
export function getProjectLinks(
  project: Project,
  labels: ProjectLinkLabels = DEFAULT_PROJECT_LINK_LABELS,
): ProjectLinkItem[] {
  const entries: Array<[ProjectLinkItem["kind"], string, string | undefined]> = [
    ["repository", labels.repository, project.links.repository],
    ...(project.links.extra ?? []).map((link): [ProjectLinkItem["kind"], string, string] => [
      "repository",
      link.label,
      link.href,
    ]),
    ["live", labels.live, project.links.live],
    ["demo", labels.demo, project.links.demo],
  ];

  return entries.flatMap(([kind, label, value]) => {
    const href = getSafeExternalUrl(value);
    return href ? [{ kind, label, href }] : [];
  });
}

/** Zero-based position of a project in the published collection. */
export function getProjectIndex(slug: string): number {
  // Project order is identical in every locale, so the English bundle is a
  // stable source for indices without needing a locale at the call site.
  const index = getContent("en").projects.findIndex((project) => project.slug === slug);
  return index === -1 ? 0 : index;
}

export type ContactEmail = {
  address: string;
  href: string;
};

/** Publish the email only when a syntactically valid address is configured. */
export function getContactEmail(profileData: Profile): ContactEmail | undefined {
  const address = profileData.email?.trim();

  if (!address || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
    return undefined;
  }

  return {
    address,
    href: `mailto:${address}`,
  };
}
