function normalizeSiteUrl(value: string | undefined): string {
  const fallback = "http://localhost:3000";

  if (!value) {
    return fallback;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return fallback;
    }

    return url.toString().replace(/\/+$/, "");
  } catch {
    return fallback;
  }
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteConfig = {
  name: "Andre Robert Silitonga",
  shortName: "Andre",
  title: "Andre Robert Silitonga — Mechatronics Engineering Student & Software Developer",
  description:
    "Portfolio of Andre Robert Silitonga, a Mechatronics Engineering student at Politeknik Negeri Batam focused on software development, artificial intelligence, and digital products.",
  url: siteUrl,
  locale: "en_US",
  location: "Batam, Indonesia",
} as const;

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath === "/" ? "" : normalizedPath}`;
}
