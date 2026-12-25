import { ViewTransition, type ReactNode } from "react";

/**
 * Route-level view transition. Pages are wrapped individually (not in the
 * layout) so enter/exit animations only run when the page content changes.
 * Unmarked navigations slide in from the right; "nav-back" navigations (for
 * example returning to the home page from a subpage) slide in from the left.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{
        "nav-back": "page-in-back",
        default: "page-in",
      }}
      exit={{
        "nav-back": "page-out-back",
        default: "page-out",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
