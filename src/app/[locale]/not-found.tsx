import { ArrowRight, Compass } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LocalizedLink } from "@/components/ui/localized-link";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NotFound");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="technical-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] opacity-50"
          />
          <Container className="relative flex min-h-[60svh] flex-col items-start justify-center py-20 md:py-28">
            <p className="eyebrow">{t("eyebrow")}</p>
            <div className="mt-5 flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-2 hidden size-11 shrink-0 place-items-center rounded-full border border-border bg-surface text-fg-muted sm:grid"
              >
                <Compass className="size-5" strokeWidth={1.8} />
              </span>
              <h1 className="type-hero max-w-3xl text-[clamp(2.25rem,7vw,4.5rem)]">{t("title")}</h1>
            </div>
            <p className="type-lead measure mt-5">{t("description")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full">
                <LocalizedLink href="/">
                  {t("backHome")}
                  <ArrowRight aria-hidden="true" strokeWidth={1.9} />
                </LocalizedLink>
              </Button>
              <Button asChild variant="secondary" size="lg" className="rounded-full">
                <LocalizedLink href="/projects">{t("viewProjects")}</LocalizedLink>
              </Button>
            </div>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
