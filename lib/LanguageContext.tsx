"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations, type Locale, type Content } from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Content;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Server-rendered HTML is always English; if the visitor previously chose
  // Spanish we switch right after mount. That's a one-time, one-directional
  // flip for returning visitors — new visitors see no change at all.
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("locale");
      if (stored === "en" || stored === "es") {
        setLocaleState(stored);
      }
    } catch {
      // localStorage unavailable — just stay on the default locale.
    }
  }, []);

  function setLocale(next: Locale) {
    setLocaleState(next);
    try {
      localStorage.setItem("locale", next);
    } catch {
      // localStorage unavailable — selection just won't persist.
    }
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
