import { ArrowRight, ArrowUpRight, MapPin, Plus, Sparkles } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";

import { getContent } from "@content/index";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { Typewriter } from "@/components/ui/typewriter";
import { LocalizedLink } from "@/components/ui/localized-link";
import { toLocale } from "@/i18n/routing";
import { getAllProjects, getVerifiedCertificates, getVerifiedSocialLinks } from "@/lib/content";

function motionDelay(delay: number): CSSProperties {
  return { animationDelay: `${delay}ms` };
}

function depth(x: number, y: number, scale = 1): CSSProperties {
  return {
    "--depth-x": `${x}px`,
    "--depth-y": `${y}px`,
    "--depth-scale": scale,
  } as CSSProperties;
}

/**
 * Typographic identity plate used only when no professional portrait is
 * configured. It is intentionally not a substitute portrait or stock photo.
 */
function IdentityPlate({
  profile,
  labels,
}: {
  profile: ReturnType<typeof getContent>["profile"];
  labels: { identity: string; location: string; institution: string; program: string };
}) {
  const rows = [
    { label: labels.location, value: profile.location },
    { label: labels.institution, value: profile.institution },
    { label: labels.program, value: profile.program },
  ];

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[32px] border border-border" />
      <div className="hero-frame-in relative overflow-hidden rounded-[28px] border border-border bg-surface">
        <div
          aria-hidden="true"
          className="technical-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)] opacity-70"
        />
        <div className="relative flex min-h-[24rem] flex-col justify-between gap-10 p-6 sm:min-h-[27rem] sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="eyebrow">{labels.identity}</span>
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
            {rows.map((row) => (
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

function OrbitBadge({ label }: { label: string }) {
  return (
    <div
      aria-hidden="true"
      style={depth(14, 10)}
      className="hero-depth absolute -bottom-7 -left-4 z-20 grid size-24 place-items-center rounded-full border border-border bg-bg/90 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur sm:-left-7 sm:size-28"
    >
      <svg viewBox="0 0 100 100" className="orbit-ring size-full">
        <defs>
          <path id="hero-orbit-path" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
        </defs>
        <text className="fill-fg-muted font-mono text-[7.4px] tracking-[0.16em] uppercase">
          <textPath href="#hero-orbit-path" startOffset="0">
            {label}
          </textPath>
        </text>
      </svg>
      <span className="absolute grid size-9 place-items-center rounded-full bg-accent text-accent-fg">
        <Sparkles className="size-4" strokeWidth={2} />
      </span>
    </div>
  );
}

export async function Hero() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("Hero");
  const { profile } = getContent(locale);
  const socialLinks = getVerifiedSocialLinks(locale);
  const photo = profile.photo;
  const availability = profile.availability;
  const projectCount = getAllProjects(locale).length;
  const certificateCount = getVerifiedCertificates(locale).length;
  const focusPhrases = t.raw("focusPhrases") as string[];
  const [city, country] = profile.location.split(",").map((part) => part.trim());
  const heroStats = [
    { value: String(projectCount).padStart(2, "0"), label: t("projects") },
    { value: String(certificateCount).padStart(2, "0"), label: t("certificates") },
    { value: "D4", label: t("mechatronics") },
  ] as const;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-hero-spotlight=""
      className="relative isolate scroll-mt-20 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="technical-grid absolute inset-y-0 right-0 hidden w-[55%] [mask-image:linear-gradient(to_left,black,transparent_85%)] opacity-60 lg:block" />
        <div className="hero-orb orb-a top-[-12rem] right-[-8rem] size-[34rem]" />
        <div className="hero-orb orb-b top-[42%] left-[-10rem] size-[26rem] opacity-40" />
        <div className="hero-spotlight absolute inset-0" />
      </div>

      <Container className="relative grid items-center gap-14 py-12 md:py-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-14 lg:py-24">
        <div className="max-w-2xl">
          <div
            className="hero-lift flex flex-wrap items-center gap-x-4 gap-y-2.5"
            style={motionDelay(60)}
          >
            <p className="eyebrow inline-flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-3.5 text-accent-strong" strokeWidth={2} />
              {profile.location}
            </p>
            {availability ? (
              <span className="pill-shimmer inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[0.625rem] leading-[1.15] tracking-[0.08em] text-accent-strong uppercase sm:text-[0.6875rem]">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="pulse-dot absolute inline-flex size-2 rounded-full bg-accent" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {availability}
              </span>
            ) : null}
          </div>

          <h1 id="hero-title" className="type-hero hero-lift mt-5" style={motionDelay(140)}>
            {t("greeting")}{" "}
            <span className="relative inline-block">
              {profile.displayName}
              <span aria-hidden="true" className="text-accent-strong">
                .
              </span>
              <span
                aria-hidden="true"
                className="hero-underline absolute -bottom-1 left-0 h-[3px] w-full bg-accent sm:h-1"
              />
            </span>
          </h1>

          <p
            className="hero-lift mt-6 font-heading text-xl leading-snug font-medium tracking-[-0.015em] text-fg sm:text-2xl"
            style={motionDelay(260)}
          >
            {profile.professionalTitle}
          </p>
          <p
            className="hero-lift mt-2 font-mono text-[0.6875rem] tracking-[0.1em] text-fg-muted uppercase sm:text-xs"
            style={motionDelay(320)}
          >
            {profile.fullName} · {profile.institution}
          </p>

          <p className="type-lead measure hero-lift mt-5" style={motionDelay(380)}>
            {profile.tagline}
          </p>

          <p
            className="hero-lift mt-4 flex min-h-5 items-baseline gap-2 font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase sm:text-[0.6875rem]"
            style={motionDelay(430)}
          >
            <span className="shrink-0 text-accent-strong">{t("focus")}</span>
            <Typewriter phrases={focusPhrases} />
          </p>

          <div
            className="hero-lift mt-8 flex flex-wrap items-center gap-3"
            style={motionDelay(460)}
          >
            <Button
              asChild
              size="lg"
              className="group rounded-full shadow-[0_18px_40px_-22px_var(--accent)]"
              data-magnetic=""
              data-magnetic-strength="0.24"
            >
              <LocalizedLink href="/#projects">
                {t("viewProjects")}
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.9}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </LocalizedLink>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="group rounded-full"
              data-magnetic=""
              data-magnetic-strength="0.18"
            >
              <LocalizedLink href="/#contact">
                {t("contactMe")}
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.9}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </LocalizedLink>
            </Button>
          </div>

          {socialLinks.length > 0 ? (
            <div className="hero-rise" style={motionDelay(540)}>
              <SocialLinks links={socialLinks} className="mt-6" size="sm" />
            </div>
          ) : null}

          <dl
            className="hero-lift mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-5"
            style={motionDelay(620)}
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="group/stat flex flex-col">
                <dt className="order-2 mt-1 font-mono text-[0.625rem] tracking-[0.12em] text-fg-muted uppercase transition-colors duration-300 group-hover/stat:text-fg">
                  {stat.label}
                </dt>
                <dd className="order-1 font-heading text-2xl font-semibold tracking-[-0.03em] text-fg tabular-nums transition-transform duration-300 ease-out group-hover/stat:-translate-y-0.5 sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[24rem] sm:max-w-[26rem] lg:max-w-[28rem]">
          {photo ? (
            <figure className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[34px] border border-border sm:-inset-4"
              />
              <div
                aria-hidden="true"
                className="absolute -top-1 -left-1 z-10 size-14 rounded-tl-[28px] border-t-2 border-l-2 border-accent sm:size-16"
              />
              <div
                aria-hidden="true"
                className="absolute -right-1 -bottom-1 z-10 size-14 rounded-br-[28px] border-r-2 border-b-2 border-accent sm:size-16"
              />

              <div
                className="hero-frame-in relative aspect-[4/5] overflow-hidden rounded-[28px] border border-border bg-surface-2"
                style={motionDelay(120)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 28rem, (min-width: 640px) 26rem, 88vw"
                  style={depth(6, 4, 1.04)}
                  className="hero-depth object-cover object-[center_28%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                />
              </div>

              <OrbitBadge label={t("orbit")} />

              <div className="float-soft absolute top-6 -right-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-border bg-bg/90 px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur sm:flex lg:-right-5">
                <span aria-hidden="true" className="relative flex size-2.5 shrink-0">
                  <span className="pulse-dot absolute inline-flex size-2.5 rounded-full bg-accent" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
                </span>
                <span>
                  <span className="block font-heading text-sm leading-none font-semibold tracking-tight text-fg">
                    {t("basedIn", { city: city ?? profile.location })}
                  </span>
                  <span className="mt-1 block font-mono text-[0.5625rem] tracking-[0.12em] text-fg-muted uppercase">
                    {country ?? ""}
                  </span>
                </span>
              </div>

              <div
                className="float-soft absolute -right-2 bottom-20 z-20 hidden items-center gap-2 rounded-full border border-border bg-bg/90 px-3.5 py-2 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur sm:flex lg:-right-5"
                style={{ animationDelay: "-3.2s" }}
              >
                <Sparkles
                  aria-hidden="true"
                  className="size-3.5 text-accent-strong"
                  strokeWidth={2}
                />
                <span className="font-mono text-[0.625rem] tracking-[0.08em] text-fg uppercase">
                  {t("mechatronicsSoftware")}
                </span>
              </div>

              <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pl-24 font-mono text-[10px] tracking-[0.12em] text-fg-muted uppercase sm:pl-28">
                <span>{profile.fullName}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
          ) : (
            <IdentityPlate
              profile={profile}
              labels={{
                identity: t("identity"),
                location: t("location"),
                institution: t("institution"),
                program: t("program"),
              }}
            />
          )}
        </div>
      </Container>
    </section>
  );
}
