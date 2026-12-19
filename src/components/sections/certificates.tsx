import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { LazyCertificateGallery } from "@/components/certificates/lazy-certificate-gallery";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Certificate } from "@/types/content";

type CertificatesSectionProps = {
  certificates: readonly Certificate[];
};

/**
 * Homepage certificates preview. The section is omitted entirely when no
 * verified certificates exist (the navbar and footer links are hidden too).
 */
export function CertificatesSection({ certificates }: CertificatesSectionProps) {
  if (certificates.length === 0) {
    return null;
  }

  return (
    <Section id="certificates" titleId="certificates-title">
      <Reveal>
        <SectionHeading
          index="05"
          eyebrow="Certificates"
          titleId="certificates-title"
          title="Verified learning, documented."
          description="A selection of completed certificates and credentials. Open any preview to inspect it in detail."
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
          <Link href="/certificates">
            View all certificates
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Button>
      </Reveal>
    </Section>
  );
}
