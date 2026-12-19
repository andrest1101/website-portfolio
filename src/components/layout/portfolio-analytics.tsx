"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Analytics is opt-in so development, preview, and local production builds
 * never load analytics scripts. Set NEXT_PUBLIC_ENABLE_ANALYTICS=true only
 * after the site is deployed to Vercel.
 */
const analyticsEnabled = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";

export function PortfolioAnalytics() {
  if (!analyticsEnabled) {
    return null;
  }

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
