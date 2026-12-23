import { ArrowUp, Download } from "lucide-react";
import { cacheLife } from "next/cache";
import { LocalizedLink } from "@/components/ui/localized-link";
import { getLocale, getTranslations } from "next-intl/server";

import { Brand } from "@/components/layout/brand";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MotionToggle } from "@/components/layout/motion-toggle";
import { Container } from "@/components/ui/container";
import { SmoothHashLink } from "@/components/ui/smooth-hash-link";
import { SocialLinks } from "@/components/ui/social-links";
import { getContent } from "@content/index";
import { toLocale } from "@/i18n/routing";
import { getVerifiedCertificates, getVerifiedSocialLinks } from "@/lib/content";
import { isCvAvailable } from "@/lib/cv";
import { navLabelKey, sectionNavItems } from "@/lib/navigation";

const footerLinkClass =
  "group relative inline-flex min-h-11 items-center text-sm text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus rounded-md after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100";

async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("Footer");
  const tNav = await getTranslations("Navigation");
  const { profile } = getContent(locale);
  const socialLinks = getVerifiedSocialLinks(locale);
  const certificatesAvailable = getVerifiedCertificates(locale).length > 0;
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
              {t("intro", { title: profile.professionalTitle, location: profile.location })}
            </p>
            {socialLinks.length > 0 ? <SocialLinks links={socialLinks} className="mt-5" /> : null}
          </div>

          <nav aria-label={t("sections")}>
            <p className="eyebrow">{t("sections")}</p>
            <ul className="mt-3 flex flex-col items-start">
              {sectionLinks.map((item) => (
                <li key={item.id}>
                  <SmoothHashLink href={item.href} className={footerLinkClass}>
                    {tNav(navLabelKey(item.id))}
                  </SmoothHashLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("pages")}>
            <p className="eyebrow">{t("pages")}</p>
            <ul className="mt-3 flex flex-col items-start">
              <li>
                <LocalizedLink href="/projects" className={footerLinkClass}>
                  {t("allProjects")}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink href="/design" className={footerLinkClass}>
                  {tNav("design")}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink href="/art" className={footerLinkClass}>
                  {tNav("art")}
                </LocalizedLink>
              </li>
              {certificatesAvailable ? (
                <li>
                  <LocalizedLink href="/certificates" className={footerLinkClass}>
                    {tNav("certificates")}
                  </LocalizedLink>
                </li>
              ) : null}
              {cvAvailable ? (
                <li>
                  <a href="/cv" className={`${footerLinkClass} gap-2`} download>
                    {t("downloadCv")}
                    <Download aria-hidden="true" className="size-4" strokeWidth={1.9} />
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights", { year, name: profile.fullName })}</p>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher />
            <MotionToggle showLabel />
            <span className="font-mono text-xs tracking-[0.08em] uppercase">
              {profile.location}
            </span>
            <SmoothHashLink
              href="/#top"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-fg transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {t("backToTop")}
              <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.9} />
            </SmoothHashLink>
          </div>
        </div>
      </Container>
    </footer>
  );
}
