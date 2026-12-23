import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PageTransition } from "@/components/layout/page-transition";
import { AboutSection } from "@/components/sections/about";
import { ArtTeaser } from "@/components/sections/art-teaser";
import { CertificatesSection } from "@/components/sections/certificates";
import { ContactSection } from "@/components/sections/contact";
import { DesignTeaser } from "@/components/sections/design-teaser";
import { ExperienceSection } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { SkillsSection } from "@/components/sections/skills";
import { TechMarquee } from "@/components/ui/tech-marquee";
import { getContent } from "@content/index";
import { toLocale } from "@/i18n/routing";
import { getVerifiedCertificates } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const current = toLocale(locale);
  const t = await getTranslations({ locale: current, namespace: "Metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/",
    absoluteTitle: true,
    locale: current,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const current = toLocale(locale);
  const certificates = getVerifiedCertificates(current);
  const hasCertificates = certificates.length > 0;
  const skills = getContent(current).skills;

  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <TechMarquee skills={skills} />
        <AboutSection />
        <FeaturedProjects />
        <ExperienceSection />
        <SkillsSection />
        {hasCertificates ? <CertificatesSection certificates={certificates} /> : null}
        <DesignTeaser index={hasCertificates ? "06" : "05"} />
        <ArtTeaser index={hasCertificates ? "07" : "06"} />
        <ContactSection index={hasCertificates ? "08" : "07"} />
      </main>
    </PageTransition>
  );
}
