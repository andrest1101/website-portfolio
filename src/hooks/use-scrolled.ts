"use client";

import { useSyncExternalStore } from "react";

const SCROLL_THRESHOLD = 8;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function getScrolledSnapshot() {
  return window.scrollY > SCROLL_THRESHOLD;
}

function getServerSnapshot() {
  return false;
}

/** True once the page has scrolled past the very top. */
export function useScrolled(): boolean {
  return useSyncExternalStore(subscribeToScroll, getScrolledSnapshot, getServerSnapshot);
}
