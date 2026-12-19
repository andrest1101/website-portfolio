import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";

import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  const current = locale ?? (await rootParams.locale());

  if (!hasLocale(routing.locales, current)) {
    notFound();
  }

  return {
    locale: current,
    messages: (await import(`../../messages/${current}.json`)).default,
  };
});
