"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      id="theme-toggle"
      type="button"
      onClick={handleToggle}
      aria-label={mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : "Toggle color theme"}
      className="group inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-transparent text-ink-secondary transition-colors duration-200 hover:border-border-strong hover:text-ink cursor-pointer"
    >
      {!mounted ? (
        <span className="h-3.5 w-3.5" aria-hidden="true" />
      ) : isDark ? (
        <Sun className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.6} />
      ) : (
        <Moon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-12" strokeWidth={1.6} />
      )}
    </button>
  );
}
