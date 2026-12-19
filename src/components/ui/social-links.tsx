import { ArrowUpRight } from "lucide-react";

import { SocialIcon } from "@/components/ui/social-icon";
import { getSafeSocialHref } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types/content";

type SocialLinksProps = {
  links: readonly SocialLink[];
  className?: string;
  size?: "sm" | "md";
};

/** Renders only social links that have a verified, safe destination. */
export function SocialLinks({ links, className, size = "md" }: SocialLinksProps) {
  const validLinks = links.flatMap((link) => {
    const href = getSafeSocialHref(link);
    return href ? [{ ...link, href }] : [];
  });

  if (validLinks.length === 0) {
    return null;
  }

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {validLinks.map((link) => {
        const isEmail = link.platform === "email";

        return (
          <li key={`${link.platform}-${link.href}`}>
            <a
              href={link.href}
              {...(isEmail ? {} : { target: "_blank", rel: "noreferrer noopener" })}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border border-border bg-surface font-medium text-fg transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                size === "sm" ? "min-h-11 px-4 text-sm" : "min-h-11 px-4.5 text-sm",
              )}
            >
              <SocialIcon
                platform={link.platform}
                className="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
              />
              <span>{link.label}</span>
              {isEmail ? null : (
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-fg-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  strokeWidth={1.9}
                />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
