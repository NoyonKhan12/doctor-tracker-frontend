"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useThemeStore } from "@/lib/useTheme";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const hydrate = useThemeStore((state) => state.hydrate);
  const toggle = useThemeStore((state) => state.toggle);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-ink/10 bg-surface text-ink-secondary transition-colors hover:border-primary/40 hover:text-primary"
    >
      <Sun
        className={cn(
          "h-4 w-4 absolute transition-all duration-300",
          isDark ? "scale-100 rotate-0" : "scale-0 -rotate-90"
        )}
        aria-hidden
      />
      <Moon
        className={cn(
          "h-4 w-4 absolute transition-all duration-300",
          isDark ? "scale-0 rotate-90" : "scale-100 rotate-0"
        )}
        aria-hidden
      />
    </button>
  );
}

export default ThemeToggle;
