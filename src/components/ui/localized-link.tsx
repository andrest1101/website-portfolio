import NextLink from "next/link";
import { useLocale } from "next-intl";
import type { ComponentProps } from "react";

import type { Locale } from "@/i18n/routing";
import { localeHref } from "@/lib/href";

/**
 * Internal link that prefixes the active locale. `useLocale` works in both
 * Server and Client Components, so this stays usable in either context.
 */
export function LocalizedLink({ href, ...props }: ComponentProps<typeof NextLink>) {
  const locale = useLocale() as Locale;

  return <NextLink href={typeof href === "string" ? localeHref(locale, href) : href} {...props} />;
}
