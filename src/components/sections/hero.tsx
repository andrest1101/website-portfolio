import { ArrowRight, MapPin, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { profile } from "@content/profile";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { getVerifiedSocialLinks } from "@/lib/content";

const identityRows = [
  { label: "Location", value: profile.location },
  { label: "Institution", value: profile.institution },
  { label: "Program", value: profile.program },
] as const;

/**
 * Typographic identity plate used until a real professional portrait is
 * supplied. It is intentionally not a substitute portrait or stock photo.
 */
function IdentityPlate() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[28px] border border-border/80"
      />
      <div className="relative overflow-hidden rounded-[24px] border border-border bg-surface">
        <div
          aria-hidden="true"
          className="technical-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)] opacity-70"
        />
        <div className="relative flex min-h-[24rem] flex-col justify-between gap-10 p-6 sm:min-h-[27rem] sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="eyebrow">Identity / Portfolio</span>
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full border border-border bg-bg/70 text-fg-muted"
            >
              <Plus className="size-4" strokeWidth={1.8} />
            </span>
          </div>

          <div className="flex items-end gap-3">
            <span
              aria-hidden="true"
              className="font-heading text-[clamp(4.5rem,15vw,8.25rem)] leading-[0.78] font-semibold tracking-[-0.055em] text-fg"
            >
              ARS
            </span>
            <span aria-hidden="true" className="mb-2 size-2.5 shrink-0 bg-accent" />
          </div>

          <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border">
            {identityRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 bg-surface px-4 py-2.5"
              >
                <dt className="font-mono text-[10px] tracking-[0.12em] text-fg-muted uppercase">
                  {row.label}
                </dt>
                <dd className="text-right text-[0.8125rem] leading-snug text-fg">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const socialLinks = getVerifiedSocialLinks();
  const photo = profile.photo;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative scroll-mt-20 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="technical-grid absolute inset-y-0 right-0 hidden w-[55%] [mask-image:linear-gradient(to_left,black,transparent_85%)] opacity-60 lg:block" />
      </div>

      <Container className="relative grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14 lg:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow inline-flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-3.5 text-accent-strong" strokeWidth={2} />
            {profile.location}
          </p>

          <h1 id="hero-title" className="type-hero mt-5">
            Hi, I&apos;m Andre<span className="text-accent-strong">.</span>
          </h1>

          <p className="mt-6 font-heading text-xl leading-snug font-medium tracking-[-0.015em] text-fg sm:text-2xl">
            {profile.professionalTitle}
          </p>
          <p className="mt-2 font-mono text-[0.6875rem] tracking-[0.1em] text-fg-muted uppercase sm:text-xs">
            {profile.fullName} · {profile.institution}
          </p>

          <p className="type-lead measure mt-5">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/#projects">
                View Projects
                <ArrowRight aria-hidden="true" strokeWidth={1.9} />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="rounded-full">
              <Link href="/#contact">Contact Me</Link>
            </Button>
          </div>

          {socialLinks.length > 0 ? (
            <SocialLinks links={socialLinks} className="mt-6" size="sm" />
          ) : null}
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-[28rem]">
          {photo ? (
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-border bg-surface-2">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 28rem, (min-width: 640px) 26rem, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.12em] text-fg-muted uppercase">
                <span>{profile.fullName}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
          ) : (
            <IdentityPlate />
          )}
        </div>
      </Container>
    </section>
  );
}
