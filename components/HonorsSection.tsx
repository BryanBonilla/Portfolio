"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";
import { Waypoint } from "./Waypoint";
import { Reveal } from "./Reveal";
import { VoyageShip } from "./icons";
import { useLanguage } from "@/lib/LanguageContext";
import { WAVE_CLOSED, WAVE_OPEN, WAVE_TRANSITION } from "@/lib/waveClip";

export function HonorsSection() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const education = t.education;

  return (
    <Waypoint
      id="honors"
      bearing={t.waypoints.honors.bearing}
      title={t.waypoints.honors.title}
      subtitle={t.waypoints.honors.subtitle}
    >
      <Reveal>
        <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:gap-8">
          <motion.button
            type="button"
            layout
            onClick={() => setOpen(true)}
            whileHover={{ scale: open ? 1 : 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label={open ? t.ui.voyageShipLabel : t.ui.tapShip}
            className={`flex shrink-0 flex-col items-center justify-center gap-3 rounded-md border border-ink-3/70 bg-ink-2/40 p-6 transition-colors hover:border-gold/50 ${
              open ? "w-full sm:w-40" : "mx-auto w-full max-w-sm"
            }`}
          >
            <motion.div
              animate={
                open
                  ? { x: 0, rotate: 0 }
                  : {
                      x: [0, -2, 2, -1.5, 1.5, 0],
                      rotate: [0, -1.5, 1.5, -1, 1, 0],
                    }
              }
              transition={
                open
                  ? { duration: 0.3 }
                  : {
                      duration: 0.6,
                      repeat: Infinity,
                      repeatDelay: 2.2,
                      ease: "easeInOut",
                    }
              }
              className="w-full max-w-[11rem]"
            >
              <VoyageShip className="h-auto w-full text-gold" />
            </motion.div>
            {!open && (
              <span className="font-mono text-[0.6rem] uppercase tracking-wide text-mist/50">
                {t.ui.tapShip}
              </span>
            )}
          </motion.button>

          {open && (
            <motion.div
              initial={{ clipPath: WAVE_CLOSED, opacity: 0.6 }}
              animate={{ clipPath: WAVE_OPEN, opacity: 1 }}
              transition={WAVE_TRANSITION}
              className="w-full flex-1 rounded-md border border-ink-3/70 bg-ink-2/50 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="flex items-center gap-2.5 font-display text-xl text-foam sm:text-2xl">
                  <GraduationCap className="h-5 w-5 text-gold" />
                  {education.degree}
                </h3>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-gold/80">
                  {education.period}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-mist/60">
                {education.school}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {education.honors.map((honor) => (
                  <div
                    key={honor}
                    className="flex items-start gap-2.5 rounded-sm border border-ink-3/60 bg-ink/40 px-4 py-3"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
                    <span className="text-sm text-mist">{honor}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Reveal>
    </Waypoint>
  );
}
