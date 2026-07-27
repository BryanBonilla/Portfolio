"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  function toggle() {
    setLocale(locale === "en" ? "es" : "en");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={locale === "en" ? "Cambiar a espa\u00f1ol" : "Switch to English"}
      className="flex h-8 items-center gap-1 rounded-sm border border-ink-3 px-2 font-mono text-[0.65rem] uppercase tracking-wide text-mist transition-colors hover:border-gold/60 hover:text-gold"
    >
      <span className={locale === "en" ? "text-gold" : ""}>EN</span>
      <span className="text-ink-3">/</span>
      <span className={locale === "es" ? "text-gold" : ""}>ES</span>
    </button>
  );
}
