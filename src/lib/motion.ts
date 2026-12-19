export const MOTION_STORAGE_KEY = "andre-portfolio-motion";
export const MOTION_EVENT = "motionpreferencechange";

export type MotionPreference = "full" | "reduced";

let reducedMotionQuery: MediaQueryList | null = null;

export function getReducedMotionQuery(): MediaQueryList | null {
  if (typeof window === "undefined") {
    return null;
  }

  reducedMotionQuery ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  return reducedMotionQuery;
}

/** Explicit visitor choice, or null when the site should follow the OS. */
export function readStoredMotionPreference(): MotionPreference | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const value = localStorage.getItem(MOTION_STORAGE_KEY);
    return value === "full" || value === "reduced" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Reconcile the `data-motion` attribute with storage and the OS preference.
 * Called after hydration, on navigation, and when the OS preference changes so
 * the setting survives locale switches and client transitions.
 */
export function syncMotionPreference(): void {
  if (typeof window === "undefined") {
    return;
  }

  const root = document.documentElement;
  const stored = readStoredMotionPreference();

  if (stored) {
    root.dataset.motion = stored;
    return;
  }

  root.dataset.motion = getReducedMotionQuery()?.matches ? "reduced" : "full";
}

/** Effective motion check, honoring explicit choice before the OS setting. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const preference = document.documentElement.dataset.motion;

  if (preference === "full") {
    return false;
  }

  if (preference === "reduced") {
    return true;
  }

  return getReducedMotionQuery()?.matches ?? false;
}

export function setMotionPreference(preference: MotionPreference): void {
  document.documentElement.dataset.motion = preference;

  try {
    localStorage.setItem(MOTION_STORAGE_KEY, preference);
  } catch {
    // Storage may be unavailable; the in-memory preference still applies.
  }

  window.dispatchEvent(new Event(MOTION_EVENT));
}

/** Applies the effective motion preference before paint to avoid a flash. */
export const motionInitScript = `(function(){try{var s=localStorage.getItem("${MOTION_STORAGE_KEY}");var m=(s==="full"||s==="reduced")?s:(window.matchMedia("(prefers-reduced-motion: reduce)").matches?"reduced":"full");document.documentElement.setAttribute("data-motion",m);}catch(e){}})();`;
