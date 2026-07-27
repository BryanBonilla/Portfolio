"use client";

import { LogPoseCompass } from "./icons";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-24 border-t border-ink-3/60">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-6 py-10 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left">
        <div className="flex items-center gap-2.5 text-mist/60">
          <LogPoseCompass className="h-4 w-4 text-gold/60" />
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em]">
            {t.ui.footerTagline}
          </span>
        </div>
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-mist/40">
          &copy; {new Date().getFullYear()} {t.profile.name}
        </p>
      </div>
    </footer>
  );
}
