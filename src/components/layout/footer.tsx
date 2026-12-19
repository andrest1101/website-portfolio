import { ArrowUp, Download } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";

import { Brand } from "@/components/layout/brand";
import { MotionToggle } from "@/components/layout/motion-toggle";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@content/profile";
import { getVerifiedCertificates, getVerifiedSocialLinks } from "@/lib/content";
import { isCvAvailable } from "@/lib/cv";
import { sectionNavItems } from "@/lib/navigation";

const footerLinkClass =
  "group relative inline-flex min-h-11 items-center text-sm text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus rounded-md after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100";

async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const socialLinks = getVerifiedSocialLinks();
  const certificatesAvailable = getVerifiedCertificates().length > 0;
  const cvAvailable = isCvAvailable();
  const sectionLinks = sectionNavItems.filter(
    (item) => !item.requiresCertificates || certificatesAvailable,
  );
  const year = await getCopyrightYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Brand />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">
              {profile.professionalTitle}. Based in {profile.location}.
            </p>
            {socialLinks.length > 0 ? <SocialLinks links={socialLinks} className="mt-5" /> : null}
          </div>

          <nav aria-label="Footer sections">
            <p className="eyebrow">Sections</p>
            <ul className="mt-3 flex flex-col items-start">
              {sectionLinks.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer pages">
            <p className="eyebrow">Pages</p>
            <ul className="mt-3 flex flex-col items-start">
              <li>
                <Link href="/projects" className={footerLinkClass}>
                  All projects
                </Link>
              </li>
              {certificatesAvailable ? (
                <li>
                  <Link href="/certificates" className={footerLinkClass}>
                    Certificates
                  </Link>
                </li>
              ) : null}
              {cvAvailable ? (
                <li>
                  <a href="/cv" className={`${footerLinkClass} gap-2`} download>
                    Download CV
                    <Download aria-hidden="true" className="size-4" strokeWidth={1.9} />
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <MotionToggle showLabel />
            <span className="font-mono text-xs tracking-[0.08em] uppercase">
              {profile.location}
            </span>
            <Link
              href="/#top"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-fg transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.9} />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
