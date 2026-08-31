"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // localStorage unavailable (private browsing, etc.) — theme just
      // won't persist across reloads, which is a harmless degradation.
    }
  }

  // Avoid rendering the wrong icon before we know the real theme.
  if (theme === null) {
    return <span className="h-8 w-8 shrink-0" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? t.ui.themeToDark : t.ui.themeToLight}
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-ink-3 text-mist transition-colors hover:border-gold/60 hover:text-gold"
    >
      {theme === "light" ? (
        <Sun className="h-4 w-4 text-flag" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}
