import NextLink from "next/link";
import { useLocale } from "next-intl";
import type { ComponentProps } from "react";

import type { Locale } from "@/i18n/routing";
import { localeHref } from "@/lib/href";

const HOME_PATHS = new Set(["/", "/en", "/id"]);

function isHomePath(path: string): boolean {
  return HOME_PATHS.has(path);
}

/**
 * Route links without a hash get a directional transition type: links to the
 * home path are "back" navigations, links to a subpage are "forward".
 * Hash links are skipped because they are same-page jumps or handled by
 * `SmoothHashLink`.
 */
function transitionTypesForRouteHref(href: string): string[] | null {
  if (href.includes("#") || /^[a-z]+:\/\//.test(href)) {
    return null;
  }

  const path = href.split("#")[0].split("?")[0];
  return isHomePath(path) ? ["nav-back"] : ["nav-forward"];
}

/**
 * Internal link that prefixes the active locale. `useLocale` works in both
 * Server and Client Components, so this stays usable in either context.
 */
export function LocalizedLink({
  href,
  transitionTypes,
  ...props
}: ComponentProps<typeof NextLink>) {
  const locale = useLocale() as Locale;

  let types = transitionTypes;

  if (!types && typeof href === "string" && !href.includes("#")) {
    types = transitionTypesForRouteHref(href) ?? undefined;
  }

  return (
    <NextLink
      href={typeof href === "string" ? localeHref(locale, href) : href}
      {...(types ? { transitionTypes: types } : {})}
      {...props}
    />
  );
}
