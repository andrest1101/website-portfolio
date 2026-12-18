"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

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
            onClick={() => setTheme(option.value)}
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
