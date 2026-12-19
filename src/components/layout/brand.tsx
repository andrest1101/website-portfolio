import { SmoothHashLink } from "@/components/ui/smooth-hash-link";
import { cn } from "@/lib/utils";

type BrandProps = {
  className?: string;
};

/** Header/footer brand link with a monogram that never depends on an image. */
export function Brand({ className }: BrandProps) {
  return (
    <SmoothHashLink
      href="/#top"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-fg font-mono text-[0.625rem] font-semibold tracking-[0.04em] text-bg transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-fg"
      >
        ARS
      </span>
      <span className="font-heading text-[0.9375rem] font-semibold tracking-tight text-fg sm:text-base">
        Andre Silitonga
      </span>
    </SmoothHashLink>
  );
}
