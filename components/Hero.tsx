"use client";

import { ArrowDown, Mail } from "lucide-react";
import { JollyRogerEmblem } from "./icons";
import { Reveal } from "./Reveal";
import { useLanguage } from "@/lib/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pt-24 sm:px-10"
    >
      {/* watermark emblem */}
      <JollyRogerEmblem
        className="pointer-events-none absolute -right-24 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 text-gold opacity-[0.05] sm:-right-16 sm:h-[40rem] sm:w-[40rem] animate-drift"
      />

      <div className="relative mx-auto w-full max-w-content">
        <Reveal>
          <p className="kicker mb-6">
            {t.hero.kicker} &middot; {t.profile.location}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="font-display text-4xl leading-[1.1] text-foam sm:text-6xl lg:text-7xl">
            Bryan Gersain
            <br />
            Bonilla Nandayapa
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-5 font-display text-xl text-gold sm:text-2xl">
            {t.profile.role}
          </p>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-6 max-w-xl text-balance text-[1.05rem] leading-relaxed text-mist">
            {t.profile.tagline}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#log-book"
              className="group inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-deepink transition-colors hover:bg-gold-bright"
            >
              {t.hero.ctaPrimary}
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={`mailto:${t.profile.email}`}
              className="inline-flex items-center gap-2 rounded-sm border border-ink-3 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-foam transition-colors hover:border-gold/60 hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5" />
              {t.hero.ctaSecondary}
            </a>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink-3/70 pt-6 font-mono text-xs uppercase tracking-[0.14em] text-mist/70">
            <span>{t.hero.stat1}</span>
            <span className="text-ink-3">&bull;</span>
            <span>{t.hero.stat2}</span>
            <span className="text-ink-3">&bull;</span>
            <span>{t.hero.stat3}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
