"use client";

import Link from "next/link";
import { JollyRogerEmblem } from "@/components/icons";
import { useLanguage } from "@/lib/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <JollyRogerEmblem className="h-24 w-24 text-gold opacity-70" />
      <p className="kicker mt-8">404</p>
      <h1 className="mt-2 font-display text-3xl text-foam sm:text-4xl">
        {t.ui.notFoundTitle}
      </h1>
      <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-mist">
        {t.ui.notFoundMessage}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-deepink transition-colors hover:bg-gold-bright"
      >
        {t.ui.notFoundCta}
      </Link>
    </div>
  );
}
