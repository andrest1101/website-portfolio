import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type ExternalAnchorProps = Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  href: string;
};

/**
 * Anchor for owner-supplied files hosted elsewhere (Google Drive, Figma).
 * Always opens in a new tab without handing the opener window to the target
 * site, and keeps the shared keyboard focus ring.
 */
export function ExternalAnchor({ className, href, ...props }: ExternalAnchorProps) {
  return (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        className,
      )}
    />
  );
}
