import type { Metadata } from "next";

import { absoluteUrl, siteConfig } from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Root-relative path used for canonical and Open Graph URLs. */
  path: string;
  /** Emit the title verbatim instead of applying the root title template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
};

export const socialImageAlt =
  "Andre Robert Silitonga — Mechatronics Engineering Student and Software Developer";

/**
 * Builds complete per-page metadata: title, description, canonical URL, and
 * matching Open Graph / Twitter fields. Social images point at the generated
 * root opengraph-image route so every route keeps a preview card.
 */
export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${siteConfig.shortName}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl("/opengraph-image");

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url,
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: socialImageAlt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: socialImageAlt,
        },
      ],
    },
  };
}
