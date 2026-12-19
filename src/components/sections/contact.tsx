import { ArrowRight, Download, Info, Mail } from "lucide-react";
import Link from "next/link";

import { profile } from "@content/profile";
import { CopyEmailButton } from "@/components/sections/copy-email-button";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialLinks } from "@/components/ui/social-links";
import { getContactEmail, getVerifiedSocialLinks } from "@/lib/content";
import { isCvAvailable } from "@/lib/cv";
import { cn } from "@/lib/utils";

type ContactSectionProps = {
  /** Section index, kept in sequence whether or not certificates exist. */
  index: string;
};

export function ContactSection({ index }: ContactSectionProps) {
  const email = getContactEmail(profile);
  const socialLinks = getVerifiedSocialLinks();
  const cvAvailable = isCvAvailable();
  const hasProfileChannels = email !== undefined || socialLinks.length > 0;
  const hasAnyChannel = hasProfileChannels || cvAvailable;

  return (
    <Section id="contact" titleId="contact-title">
      <Reveal>
        <SectionHeading
          index={index}
          eyebrow="Contact"
          titleId="contact-title"
          title="Let's build something thoughtful together."
          description="Have a project, a collaboration idea, or a question about my work? I would be glad to hear from you."
        />
      </Reveal>

      <Reveal delay={100} className="mt-10">
        <div
          data-spotlight=""
          className="group relative overflow-hidden rounded-3xl border border-border bg-surface"
        >
          <div
            aria-hidden="true"
            className="technical-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)] opacity-60"
          />

          <div className="relative p-6 sm:p-8 lg:p-10">
            {hasAnyChannel ? (
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-10">
                {hasProfileChannels ? (
                  <div className="space-y-7">
                    {email ? (
                      <div>
                        <p className="eyebrow">Email</p>
                        <a
                          href={email.href}
                          className="mt-3 inline-flex items-start gap-3 self-start rounded-lg font-heading text-xl leading-snug font-semibold tracking-[-0.02em] break-all text-fg underline decoration-border decoration-1 underline-offset-[6px] transition-colors hover:text-accent-strong hover:decoration-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:text-2xl"
                        >
                          <Mail
                            aria-hidden="true"
                            className="mt-1 size-5 shrink-0 text-fg-muted"
                            strokeWidth={1.9}
                          />
                          {email.address}
                        </a>
                        <CopyEmailButton email={email.address} />
                      </div>
                    ) : null}

                    {socialLinks.length > 0 ? (
                      <div>
                        <p className="eyebrow">Profiles</p>
                        <SocialLinks links={socialLinks} className="mt-3" />
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <div
                  className={cn(
                    "flex flex-col gap-4",
                    hasProfileChannels &&
                      "border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10",
                  )}
                >
                  <div>
                    <p className="eyebrow">CV</p>
                    {cvAvailable ? (
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                        Prefer a concise summary of my background, projects, and education?
                      </p>
                    ) : (
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                        The CV will be available for download here once the final PDF is verified.
                      </p>
                    )}
                  </div>
                  {cvAvailable ? (
                    <div>
                      <Button asChild size="lg" className="rounded-full">
                        <a href="/cv" download>
                          <Download aria-hidden="true" strokeWidth={1.9} />
                          {profile.cv.label}
                        </a>
                      </Button>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-bg/70 text-fg-muted"
                >
                  <Info className="size-[18px]" strokeWidth={1.9} />
                </span>
                <div>
                  <p className="font-heading text-base font-semibold text-fg">
                    Direct contact details are not published yet.
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">
                    The professional email address, social profiles, and CV will appear here once
                    they have been verified for publication. In the meantime, you can explore the
                    project case studies.
                  </p>
                  <div className="mt-4">
                    <Link
                      href="/projects"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent-strong hover:decoration-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                    >
                      Browse projects
                      <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.9} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
