import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { projects } from "@content/projects";

const projectSlugs = new Set(projects.map((project) => project.slug));

/**
 * Unknown project slugs are rewritten to the app's not-found route before
 * rendering starts. With Cache Components, `notFound()` inside a request-time
 * dynamic page streams after the static shell and keeps a soft `200` status;
 * rejecting unknown slugs here preserves a real `404` for crawlers and clients.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.slice("/projects/".length);

  let decodedSlug = slug;
  try {
    decodedSlug = decodeURIComponent(slug);
  } catch {
    // Malformed escapes can never match a published slug.
  }

  if (projectSlugs.has(decodedSlug)) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL("/_not-found", request.url));
}

export const config = {
  matcher: "/projects/:slug",
};
