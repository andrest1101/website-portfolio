import type { Locale } from "@/i18n/routing";
import type { SiteContent } from "@/types/content";

import { enContent } from "./en";
import { idContent } from "./id";

const bundles: Record<Locale, SiteContent> = {
  en: enContent,
  id: idContent,
};

/** Returns the complete content bundle for a locale. */
export function getContent(locale: Locale): SiteContent {
  return bundles[locale] ?? bundles.en;
}
