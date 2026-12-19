"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/** Loaded only after the analytics env flag is enabled at build time. */
export function AnalyticsScripts() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
