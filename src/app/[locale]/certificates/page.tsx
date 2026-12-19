import { ArrowRight, Award } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { LazyCertificateGallery } from "@/components/certificates/lazy-certificate-gallery";
import { PageTransition } from "@/components/layout/page-transition";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SmoothHashLink } from "@/components/ui/smooth-hash-link";
import { LocalizedLink } from "@/components/ui/localized-link";
import { toLocale } from "@/i18n/routing";
import { getVerifiedCertificates } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/certificates">): Promise<Metadata> {
  const { locale } = await params;
  const current = toLocale(locale);
  const t = await getTranslations({ locale: current, namespace: "CertificatesPage" });

  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/certificates",
    locale: current,
  });
}

export default async function CertificatesPage({ params }: PageProps<"/[locale]/certificates">) {
  const { locale } = await params;
  const current = toLocale(locale);
  const t = await getTranslations("CertificatesPage");
  const certificates = getVerifiedCertificates(current);
  const categories = [...new Set(certificates.map((certificate) => certificate.category))];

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

        <section aria-labelledby="certificate-gallery-title" className="py-12 md:py-16">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">{t("gallery")}</p>
                  <h2 id="certificate-gallery-title" className="type-h3 mt-2 text-fg">
                    {t("published")}
                  </h2>
                </div>
                <p role="status" className="text-sm text-fg-muted">
                  {certificates.length > 0
                    ? t("verifiedCount", { count: certificates.length })
                    : t("none")}
                </p>
              </div>
            </Reveal>

            {certificates.length > 0 ? (
              <>
                {categories.length > 0 ? (
                  <Reveal className="mt-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="eyebrow mr-1">{t("categories")}</span>
                      <ul aria-label={t("categoriesLabel")} className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                          <li key={category}>
                            <Badge variant="outline" className="tracking-[0.02em] normal-case">
                              {category}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ) : null}

                <Reveal className="mt-8">
                  <LazyCertificateGallery certificates={certificates} />
                </Reveal>
              </>
            ) : (
              <Reveal className="mt-8">
                <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center sm:px-10 sm:py-16">
                  <span
                    aria-hidden="true"
                    className="mx-auto grid size-12 place-items-center rounded-full border border-border bg-surface-2 text-fg-muted"
                  >
                    <Award className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="type-h3 mt-5 text-fg">{t("emptyTitle")}</h3>
                  <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-fg-muted">
                    {t("emptyDescription")}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Button asChild className="rounded-full">
                      <LocalizedLink href="/projects">
                        {t("exploreProjects")}
                        <ArrowRight aria-hidden="true" strokeWidth={1.9} />
                      </LocalizedLink>
                    </Button>
                    <Button asChild variant="secondary" className="rounded-full">
                      <SmoothHashLink href="/#experience">{t("viewExperience")}</SmoothHashLink>
                    </Button>
                  </div>
                </div>
              </Reveal>
            )}
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
