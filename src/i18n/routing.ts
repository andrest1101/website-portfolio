import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "id"],
  defaultLocale: "en",
  // English keeps the existing unprefixed URLs; Indonesian lives under /id.
  localePrefix: "as-needed",
  // New visitors always land on English; the switcher stores their choice.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

/** Coerce a route param to a supported locale, falling back to English. */
export function toLocale(value: string | undefined): Locale {
  return routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;
}

/** Prefix a root-relative path for a locale (English stays unprefixed). */
export function localizedPath(locale: Locale, path: string): string {
  if (locale === routing.defaultLocale) {
    return path;
  }

  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
