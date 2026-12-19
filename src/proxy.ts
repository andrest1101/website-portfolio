import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { routing } from "@/i18n/routing";
import { projects } from "@content/en/projects";

const handleI18nRouting = createMiddleware(routing);
const projectSlugs = new Set(projects.map((project) => project.slug));

/**
 * Locale routing plus the existing unknown-project guard.
 *
 * Unknown project slugs are rewritten to the locale's not-found route before
 * rendering starts. With Cache Components, `notFound()` inside a
 * request-time dynamic page streams after the static shell and keeps a soft
 * `200` status; rejecting unknown slugs here preserves a real `404`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasIdPrefix = pathname === "/id" || pathname.startsWith("/id/");
  const locale = hasIdPrefix ? "id" : "en";
  const withoutLocale = hasIdPrefix ? pathname.slice("/id".length) || "/" : pathname;
  const match = withoutLocale.match(/^\/projects\/([^/]+)\/?$/);

  if (match) {
    let decodedSlug = match[1];

    try {
      decodedSlug = decodeURIComponent(match[1]);
    } catch {
      // Malformed escapes can never match a published slug.
    }

    if (!projectSlugs.has(decodedSlug)) {
      return NextResponse.rewrite(new URL(`/${locale}/_not-found`, request.url));
    }
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|cv|.*\\..*).*)"],
};
