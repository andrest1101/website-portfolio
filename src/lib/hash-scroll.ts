const PENDING_HASH_KEY = "andre-pending-hash";

/**
 * Remember a hash to scroll to after a cross-page navigation. Session storage
 * keeps it alive even if the navigation is handled by a fresh document.
 */
export function setPendingHash(hash: string): void {
  try {
    sessionStorage.setItem(PENDING_HASH_KEY, hash);
  } catch {
    // Storage may be unavailable; the navigation still works without the jump.
  }
}

/** Read and clear the pending hash. */
export function consumePendingHash(): string | null {
  try {
    const hash = sessionStorage.getItem(PENDING_HASH_KEY);
    sessionStorage.removeItem(PENDING_HASH_KEY);
    return hash;
  } catch {
    return null;
  }
}
