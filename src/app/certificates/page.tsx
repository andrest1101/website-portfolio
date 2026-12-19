import { ArrowRight, Award } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { LazyCertificateGallery } from "@/components/certificates/lazy-certificate-gallery";
import { PageTransition } from "@/components/layout/page-transition";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getVerifiedCertificates } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Certificates",
  description:
    "Browse verified certificates and credentials earned by Andre Robert Silitonga. Only confirmed certificates with real sources are published.",
  path: "/certificates",
});

export default function CertificatesPage() {
  const certificates = getVerifiedCertificates();
  const categories = [...new Set(certificates.map((certificate) => certificate.category))];
  const certificateLabel = certificates.length === 1 ? "certificate" : "certificates";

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
              <p className="eyebrow">Certificates</p>
              <h1 className="type-hero mt-4 sm:text-[clamp(2.75rem,6vw,4.5rem)]">
                Verified learning, documented here.
              </h1>
              <p className="type-lead measure mt-5">
                A gallery of confirmed certificates and credentials, with issuer details, dates, and
                verification links where available.
              </p>
            </div>
          </Container>
        </section>

        <section aria-labelledby="certificate-gallery-title" className="py-12 md:py-16">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Gallery</p>
                  <h2 id="certificate-gallery-title" className="type-h3 mt-2 text-fg">
                    Published certificates
                  </h2>
                </div>
                <p role="status" className="text-sm text-fg-muted">
                  {certificates.length > 0
                    ? `${certificates.length} verified ${certificateLabel}`
                    : "No verified certificates published yet."}
                </p>
              </div>
            </Reveal>

            {certificates.length > 0 ? (
              <>
                {categories.length > 0 ? (
                  <Reveal className="mt-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="eyebrow mr-1">Categories</span>
                      <ul aria-label="Certificate categories" className="flex flex-wrap gap-2">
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
                  <h3 className="type-h3 mt-5 text-fg">No verified certificates published yet.</h3>
                  <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-fg-muted">
                    Certificates are published only after they are confirmed and linked to a
                    verifiable source. Nothing is listed here until that information is available.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Button asChild className="rounded-full">
                      <Link href="/projects">
                        Explore projects
                        <ArrowRight aria-hidden="true" strokeWidth={1.9} />
                      </Link>
                    </Button>
                    <Button asChild variant="secondary" className="rounded-full">
                      <Link href="/#experience">View experience</Link>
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
