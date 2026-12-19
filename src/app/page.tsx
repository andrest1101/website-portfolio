import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/about";
import { CertificatesSection } from "@/components/sections/certificates";
import { ContactSection } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { SkillsSection } from "@/components/sections/skills";
import { PageTransition } from "@/components/layout/page-transition";
import { TechMarquee } from "@/components/ui/tech-marquee";
import { getVerifiedCertificates } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const certificates = getVerifiedCertificates();
  const hasCertificates = certificates.length > 0;

  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <TechMarquee />
        <AboutSection />
        <FeaturedProjects />
        <ExperienceSection />
        <SkillsSection />
        {hasCertificates ? <CertificatesSection certificates={certificates} /> : null}
        <ContactSection index={hasCertificates ? "06" : "05"} />
      </main>
    </PageTransition>
  );
}
