import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { getContent } from "@content/index";
import { Footer } from "@/components/layout/footer";
import { MotionController } from "@/components/layout/motion-controller";
import { Navbar } from "@/components/layout/navbar";
import { PortfolioAnalytics } from "@/components/layout/portfolio-analytics";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { HashScroll } from "@/components/ui/hash-scroll";
import { localizedPath, routing, toLocale, type Locale } from "@/i18n/routing";
import { pickClientMessages } from "@/i18n/client-messages";
import { getVerifiedSocialLinks } from "@/lib/content";
import { motionInitScript } from "@/lib/motion";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import { cn } from "@/lib/utils";

import "../globals.css";

function buildPersonJsonLd(locale: Locale): string {
  const { profile } = getContent(locale);
  const socialLinks = getVerifiedSocialLinks(locale);

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    url: absoluteUrl(localizedPath(locale, "/")),
    jobTitle: profile.professionalTitle,
    description: profile.bio[0],
    email: profile.email ? `mailto:${profile.email}` : undefined,
    image: profile.photo ? absoluteUrl(profile.photo.src) : undefined,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Batam",
      addressCountry: "ID",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.institution,
    },
    knowsAbout: profile.currentFocus,
    sameAs: socialLinks.map((link) => link.href),
  }).replace(/</g, "\\u003c");
}

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t("title"),
      template: `%s — ${siteConfig.shortName}`,
    },
    description: t("description"),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      url: "/",
      siteName: siteConfig.name,
      title: t("title"),
      description: t("description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0C" },
  ],
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const current = toLocale(locale);
  const t = await getTranslations("Layout");
  const personJsonLd = buildPersonJsonLd(current);
  const messages = pickClientMessages(await getMessages());

  return (
    <html
      lang={current}
      suppressHydrationWarning
      className={cn("font-sans", geistSans.variable, geistMono.variable, spaceGrotesk.variable)}
    >
      <body className="flex min-h-svh flex-col bg-bg text-fg antialiased">
        <Script id="preferences-init" strategy="beforeInteractive">
          {`${themeInitScript}${motionInitScript}`}
        </Script>
        <Script id="person-jsonld" type="application/ld+json" strategy="beforeInteractive">
          {personJsonLd}
        </Script>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <MotionController />
            <HashScroll />
            <a href="#main-content" className="skip-link">
              {t("skipToContent")}
            </a>
            <Navbar />
            {children}
            <Footer />
            <PortfolioAnalytics />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
