export const MOTION_STORAGE_KEY = "andre-portfolio-motion";
export const MOTION_EVENT = "motionpreferencechange";

export type MotionPreference = "system" | "full";

let reducedMotionQuery: MediaQueryList | null = null;

export function getReducedMotionQuery(): MediaQueryList | null {
  if (typeof window === "undefined") {
    return null;
  }

  reducedMotionQuery ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  return reducedMotionQuery;
}

export function readMotionPreference(): MotionPreference {
  if (typeof window === "undefined") {
    return "system";
  }

  try {
    return localStorage.getItem(MOTION_STORAGE_KEY) === "full" ? "full" : "system";
  } catch {
    return "system";
  }
}

/**
 * Effective motion check: a visitor who explicitly enables full motion on the
 * site can override their operating system's reduced-motion preference.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  if (document.documentElement.dataset.motion === "full") {
    return false;
  }

  return getReducedMotionQuery()?.matches ?? false;
}

export function setMotionPreference(preference: MotionPreference): void {
  const root = document.documentElement;

  if (preference === "full") {
    root.dataset.motion = "full";
  } else {
    delete root.dataset.motion;
  }

  try {
    localStorage.setItem(MOTION_STORAGE_KEY, preference);
  } catch {
    // Storage may be unavailable; the in-memory preference still applies.
  }

  window.dispatchEvent(new Event(MOTION_EVENT));
}

/** Applies the stored override before paint to avoid a motion flash. */
export const motionInitScript = `(function(){try{if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="full"){document.documentElement.setAttribute("data-motion","full");}}catch(e){}})();`;
