"use client";

/**
 * Loads the pre-paint theme/motion initializer.
 *
 * The server copy runs normally. When the `[locale]` root layout remounts on a
 * language switch, React creates the script again on the client where it can
 * never execute. Rendering that client copy as an inert data block keeps the
 * console clean without changing the initial behavior.
 */
export function PreferencesScript() {
  return (
    // eslint-disable-next-line @next/next/no-sync-scripts -- must run before paint on first load
    <script
      src="/preferences-init.js"
      type={typeof window === "undefined" ? undefined : "application/json"}
      suppressHydrationWarning
    />
  );
}
