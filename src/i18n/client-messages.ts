/**
 * Namespaces consumed by Client Components. Server Components use the full
 * message set from the request config, so only these need to be serialized into
 * the browser payload.
 */
const CLIENT_NAMESPACES: readonly string[] = [
  "Common",
  "Navigation",
  "MobileMenu",
  "Language",
  "Theme",
  "Motion",
  "ProjectCard",
  "ProjectCover",
  "ProjectLinks",
  "Portrait",
  "Categories",
  "ProjectsPage",
  "CertificateGallery",
  "ArtPage",
  "DesignCategories",
  "DesignPage",
  "ProjectGallery",
  "ImageZoom",
  "Toolkit",
  "CopyEmail",
];

export function pickClientMessages<T extends Record<string, unknown>>(messages: T): T {
  return Object.fromEntries(
    Object.entries(messages).filter(([namespace]) => CLIENT_NAMESPACES.includes(namespace)),
  ) as T;
}
