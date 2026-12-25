import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { DesignGallery } from "@/components/design/design-gallery";
import { PageTransition } from "@/components/layout/page-transition";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getDesignWorks } from "@content/design";
import { toLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/design">): Promise<Metadata> {
  const { locale } = await params;
  const current = toLocale(locale);
  const t = await getTranslations({ locale: current, namespace: "DesignPage" });

  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/design",
    locale: current,
  });
}

export default async function DesignPage() {
  const t = await getTranslations("DesignPage");
  const locale = toLocale(await getLocale());
  const works = getDesignWorks(locale);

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

        <section aria-labelledby="design-gallery-title" className="py-12 md:py-16">
          <Container>
            <Reveal>
              <div className="mb-7">
                <p className="eyebrow">{t("gallery")}</p>
                <h2 id="design-gallery-title" className="type-h3 mt-2 text-fg">
                  {t("works")}
                </h2>
              </div>

              <DesignGallery works={works} />
            </Reveal>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
