import type { MetadataRoute } from "next";

import { localizedPath, routing } from "@/i18n/routing";
import { getAllProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

type SitemapRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: SitemapRoute[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    { path: "/projects", changeFrequency: "weekly", priority: 0.8 },
    ...getAllProjects("en").map((project) => ({
      path: `/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { path: "/certificates", changeFrequency: "monthly", priority: 0.5 },
    { path: "/design", changeFrequency: "monthly", priority: 0.6 },
    { path: "/art", changeFrequency: "monthly", priority: 0.6 },
  ];

  return routing.locales.flatMap((locale) =>
    routes.map((route) => ({
      url: absoluteUrl(localizedPath(locale, route.path)),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          en: absoluteUrl(route.path),
          id: absoluteUrl(localizedPath("id", route.path)),
        },
      },
    })),
  );
}
