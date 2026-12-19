import type { ReactNode } from "react";

/**
 * Remounts on route navigation so each page enters with a short, transform-only
 * transition. Content is never hidden while waiting for JavaScript.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter flex flex-1 flex-col">{children}</div>;
}
