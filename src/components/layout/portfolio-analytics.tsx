import dynamic from "next/dynamic";

/**
 * Analytics is opt-in so development, preview, and local production builds
 * never load analytics scripts. Set NEXT_PUBLIC_ENABLE_ANALYTICS=true only
 * after the site is deployed to Vercel.
 */
const analyticsEnabled = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";

const AnalyticsScripts = dynamic(() =>
  import("./analytics-scripts").then((mod) => ({ default: mod.AnalyticsScripts })),
);

export function PortfolioAnalytics() {
  if (!analyticsEnabled) {
    return null;
  }

  return <AnalyticsScripts />;
}
