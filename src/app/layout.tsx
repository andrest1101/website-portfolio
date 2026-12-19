import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";

import { profile } from "@content/profile";
import { Footer } from "@/components/layout/footer";
import { MotionController } from "@/components/layout/motion-controller";
import { Navbar } from "@/components/layout/navbar";
import { PortfolioAnalytics } from "@/components/layout/portfolio-analytics";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { getVerifiedSocialLinks } from "@/lib/content";
import { motionInitScript } from "@/lib/motion";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import { cn } from "@/lib/utils";

import "./globals.css";

const verifiedSocialLinks = getVerifiedSocialLinks();

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: siteConfig.url,
  jobTitle: profile.professionalTitle,
  description: profile.bio[0] ?? siteConfig.description,
  email: profile.email ? `mailto:${profile.email}` : undefined,
  image: profile.photo ? absoluteUrl(profile.photo.src) : undefined,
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
  sameAs: verifiedSocialLinks.map((link) => link.href),
}).replace(/</g, "\\u003c");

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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0C" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", geistSans.variable, geistMono.variable, spaceGrotesk.variable)}
    >
      <body className="flex min-h-svh flex-col bg-bg text-fg antialiased">
        <script
          id="preferences-init"
          dangerouslySetInnerHTML={{ __html: `${themeInitScript}${motionInitScript}` }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
        <ThemeProvider>
          <MotionController />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          {children}
          <Footer />
          <PortfolioAnalytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
