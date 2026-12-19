"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";

import { useTheme, type Theme } from "@/components/layout/theme-provider";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ViewTransition = {
  finished: Promise<void>;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => ViewTransition;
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
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
] as const;

function resolvedTheme(theme: Theme): "light" | "dark" {
  if (theme !== "system") {
    return theme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function themeBackground(theme: "light" | "dark"): string {
  const probe = document.createElement("div");
  probe.className = theme === "dark" ? "dark" : "";
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;";
  document.body.appendChild(probe);
  const color = getComputedStyle(probe).getPropertyValue("--bg").trim();
  probe.remove();

  return color || (theme === "dark" ? "#0b0b0c" : "#fafaf7");
}

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("Theme");
  const { theme, setTheme } = useTheme();
  const mounted = useHydrated();
  const busy = useRef(false);
  const activeIndex = mounted ? options.findIndex((option) => option.value === theme) : -1;

  function handleThemeChange(value: Theme, event: MouseEvent<HTMLButtonElement>) {
    if (busy.current) {
      return;
    }

    if (prefersReducedMotion()) {
      setTheme(value);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const doc = document as ViewTransitionDocument;

    if (doc.startViewTransition) {
      const root = document.documentElement;

      root.style.setProperty("--vt-x", `${x}px`);
      root.style.setProperty("--vt-y", `${y}px`);
      root.style.setProperty("--theme-vt-old", "theme-settle");
      root.style.setProperty("--theme-vt-new", "theme-reveal");

      busy.current = true;
      const transition = doc.startViewTransition(() => {
        flushSync(() => setTheme(value));
      });
      void transition.finished.finally(() => {
        busy.current = false;
        root.style.removeProperty("--theme-vt-old");
        root.style.removeProperty("--theme-vt-new");
      });
      return;
    }

    // Fallback circular reveal for browsers without View Transitions.
    const overlay = document.createElement("div");
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.cssText = `position:fixed;inset:0;z-index:9999;pointer-events:none;background:${themeBackground(
      resolvedTheme(value),
    )};clip-path:circle(0 at ${x}px ${y}px);`;
    document.body.appendChild(overlay);

    busy.current = true;
    const animation = overlay.animate(
      [
        { clipPath: `circle(0 at ${x}px ${y}px)` },
        { clipPath: `circle(150vmax at ${x}px ${y}px)` },
      ],
      { duration: 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
    );

    void animation.finished
      .then(() => {
        setTheme(value);
        window.requestAnimationFrame(() => overlay.remove());
      })
      .catch(() => overlay.remove())
      .finally(() => {
        busy.current = false;
      });
  }

  return (
    <div
      role="group"
      aria-label={t("group")}
      className={cn(
        "relative inline-flex items-center rounded-full border border-border bg-surface p-1",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 bottom-1 left-1 w-11 rounded-full bg-fg transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          activeIndex >= 0 ? "opacity-100" : "opacity-0",
        )}
        style={{ transform: `translateX(${Math.max(0, activeIndex) * 100}%)` }}
      />
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = mounted && theme === option.value;
        const label = t(option.value);

        return (
          <button
            key={option.value}
            type="button"
            aria-label={label}
            aria-pressed={isActive}
            title={label}
            onClick={(event) => handleThemeChange(option.value, event)}
            className={cn(
              "relative z-10 grid size-11 place-items-center rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              isActive ? "text-bg" : "text-fg-muted hover:text-fg",
            )}
          >
            <Icon
              aria-hidden="true"
              className={cn(
                "size-[18px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive ? "scale-100 rotate-0" : "scale-90 -rotate-12",
              )}
              strokeWidth={1.9}
            />
          </button>
        );
      })}
    </div>
  );
}
