"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  className?: string;
  /** "compact" is a single toggle; "options" shows both languages. */
  variant?: "compact" | "options";
};

export function LanguageSwitcher({ className, variant = "compact" }: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Language");

  function switchTo(next: Locale) {
    if (next === locale) {
      return;
    }

    const suffix = `${window.location.search}${window.location.hash}`;
    router.replace(`${pathname}${suffix}`, { locale: next });
  }

  if (variant === "options") {
    return (
      <div
        role="group"
        aria-label={t("label")}
        className={cn(
          "inline-flex items-center rounded-full border border-border bg-surface p-1",
          className,
        )}
      >
        {routing.locales.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === locale}
            onClick={() => switchTo(option)}
            className={cn(
              "min-h-11 rounded-full px-3 font-mono text-[0.6875rem] tracking-[0.08em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              option === locale
                ? "bg-fg text-bg"
                : "text-fg-muted hover:bg-surface-2 hover:text-fg",
            )}
          >
            {option}
          </button>
        ))}
      </div>
    );
  }

  const next = locale === "en" ? "id" : "en";

  return (
    <button
      type="button"
      onClick={() => switchTo(next)}
      aria-label={t("switchTo", { language: t(next) })}
      title={t("switchTo", { language: t(next) })}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[0.625rem] tracking-[0.08em] text-fg-muted uppercase transition-colors duration-200 hover:border-accent/40 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        className,
      )}
    >
      <Globe aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
      {locale}
    </button>
  );
}
