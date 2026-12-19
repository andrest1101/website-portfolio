import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { LazyCertificateGallery } from "@/components/certificates/lazy-certificate-gallery";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { LocalizedLink } from "@/components/ui/localized-link";
import type { Certificate } from "@/types/content";

type CertificatesSectionProps = {
  certificates: readonly Certificate[];
};

/**
 * Homepage certificates preview. The section is omitted entirely when no
 * verified certificates exist (the navbar and footer links are hidden too).
 */
export async function CertificatesSection({ certificates }: CertificatesSectionProps) {
  if (certificates.length === 0) {
    return null;
  }

  const t = await getTranslations("CertificatesSection");

  return (
    <Section id="certificates" titleId="certificates-title">
      <Reveal>
        <SectionHeading
          index="05"
          eyebrow={t("eyebrow")}
          titleId="certificates-title"
          title={t("title")}
          description={t("description")}
        />
      </Reveal>

      <Reveal className="mt-10">
        <LazyCertificateGallery certificates={certificates} limit={6} />
      </Reveal>

      <Reveal className="mt-8">
        <Button
          asChild
          variant="secondary"
          className="group rounded-full"
          data-magnetic=""
          data-magnetic-strength="0.18"
        >
          <LocalizedLink href="/certificates">
            {t("viewAll")}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </LocalizedLink>
        </Button>
      </Reveal>
    </Section>
  );
}
