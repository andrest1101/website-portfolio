import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ArtGallery } from "@/components/art/art-gallery";
import { PageTransition } from "@/components/layout/page-transition";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { artworks } from "@content/art";
import { toLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/art">): Promise<Metadata> {
  const { locale } = await params;
  const current = toLocale(locale);
  const t = await getTranslations({ locale: current, namespace: "ArtPage" });

  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/art",
    locale: current,
  });
}

export default async function ArtPage() {
  const t = await getTranslations("ArtPage");

  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-border bg-surface/40">
          <div
            aria-hidden="true"
            className="technical-grid pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 [mask-image:linear-gradient(to_left,black,transparent_85%)] opacity-60 lg:block"
          />
          <Container className="relative py-14 md:py-20">
            <div className="max-w-3xl">
              <p className="eyebrow">{t("eyebrow")}</p>
              <h1 className="type-hero mt-4 sm:text-[clamp(2.75rem,6vw,4.5rem)]">{t("title")}</h1>
              <p className="type-lead measure mt-5">{t("description")}</p>
            </div>
          </Container>
        </section>

        <section aria-labelledby="art-gallery-title" className="py-12 md:py-16">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">{t("gallery")}</p>
                  <h2 id="art-gallery-title" className="type-h3 mt-2 text-fg">
                    {t("works")}
                  </h2>
                </div>
                <p role="status" className="text-sm text-fg-muted">
                  {t("count", { count: artworks.length })}
                </p>
              </div>
            </Reveal>

            <ArtGallery artworks={artworks} />
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
