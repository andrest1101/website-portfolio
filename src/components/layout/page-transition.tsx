import { ViewTransition, type ReactNode } from "react";

/**
 * Route-level view transition. Pages are wrapped individually (not in the
 * layout) so enter/exit animations only run when the page content changes.
 * Browsers without View Transitions simply swap the content.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
