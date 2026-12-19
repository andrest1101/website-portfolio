/*
 * Pre-paint preferences for the portfolio.
 *
 * Applies the stored (or system) theme and motion preference before the page
 * renders. Keep the storage keys in sync with src/lib/theme.ts and
 * src/lib/motion.ts.
 */
(function () {
  try {
    var theme = localStorage.getItem("andre-portfolio-theme") || "system";
    var dark =
      theme === "dark" ||
      (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  } catch {
    // Storage can be unavailable; the system color scheme still applies.
  }

  try {
    var motion = localStorage.getItem("andre-portfolio-motion");
    var reduced =
      motion === "reduced" ||
      (motion !== "full" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    document.documentElement.setAttribute("data-motion", reduced ? "reduced" : "full");
  } catch {
    // Without storage the OS media query still drives the CSS fallback.
  }
})();
