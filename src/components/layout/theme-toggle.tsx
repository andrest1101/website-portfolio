"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type Theme } from "@/components/layout/theme-provider";
import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/utils";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

const emptySubscribe = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

const options = [
  { value: "light", label: "Use light theme", icon: Sun },
  { value: "dark", label: "Use dark theme", icon: Moon },
  { value: "system", label: "Use system theme", icon: Monitor },
] as const;

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useHydrated();

  function handleThemeChange(value: Theme, event: MouseEvent<HTMLButtonElement>) {
    const doc = document as ViewTransitionDocument;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduceMotion) {
      setTheme(value);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty("--vt-x", `${rect.left + rect.width / 2}px`);
    document.documentElement.style.setProperty("--vt-y", `${rect.top + rect.height / 2}px`);

    doc.startViewTransition(() => {
      flushSync(() => setTheme(value));
    });
  }

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface p-1",
        className,
      )}
    >
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = mounted && theme === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-label={option.label}
            aria-pressed={isActive}
            title={option.label}
            onClick={(event) => handleThemeChange(option.value, event)}
            className={cn(
              "grid size-11 place-items-center rounded-full transition-colors duration-200",
              isActive ? "bg-fg text-bg" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
            )}
          >
            <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.9} />
          </button>
        );
      })}
    </div>
  );
}
