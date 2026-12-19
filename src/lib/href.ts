import { localizedPath, type Locale } from "@/i18n/routing";

/** Paths that are intentionally locale-independent. */
const NON_LOCALIZED_PATHS = new Set([
  "/cv",
  "/icon.svg",
  "/opengraph-image",
  "/twitter-image",
  "/sitemap.xml",
  "/robots.txt",
]);

/**
 * Prefix an internal href for a locale while preserving query and hash.
 * External URLs, mailto links, and locale-independent routes pass through.
 */
export function localeHref(locale: Locale, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const url = new URL(href, "http://local");

  if (NON_LOCALIZED_PATHS.has(url.pathname)) {
    return href;
  }

  if (url.pathname === `/${locale}` || url.pathname.startsWith(`/${locale}/`)) {
    return href;
  }

  return `${localizedPath(locale, url.pathname)}${url.search}${url.hash}`;
}
