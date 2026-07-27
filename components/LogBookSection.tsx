"use client";

import { motion } from "motion/react";
import { Waypoint } from "./Waypoint";
import { Reveal } from "./Reveal";
import { WantedSilhouette, LogPoseCompass } from "./icons";
import { useLanguage } from "@/lib/LanguageContext";
import { useInView } from "@/lib/useInView";

// Deterministic per-card tilt (no Math.random(), which would mismatch
// between server and client render and break hydration). Written as full
// literal class names so Tailwind's scanner picks them up at build time —
// a template-literal class like `rotate-[${tilt}]` would not be detected.
const TILT_CLASSES = [
  "rotate-[-1.6deg]",
  "rotate-[1.3deg]",
  "rotate-[-1deg]",
  "rotate-[1.7deg]",
];

function LogBookWaypointIcon() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-3 bg-ink-2 text-gold shadow-sm"
    >
      <motion.div
        animate={{ rotate: inView ? 360 : 0 }}
        transition={
          inView
            ? { duration: 4, repeat: Infinity, ease: "linear" }
            : { duration: 0.4 }
        }
        className="h-5 w-5"
      >
        <LogPoseCompass className="h-full w-full" />
      </motion.div>
    </div>
  );
}

export function LogBookSection() {
  const { t } = useLanguage();

  return (
    <Waypoint
      id="log-book"
      bearing={t.waypoints.logBook.bearing}
      title={t.waypoints.logBook.title}
      subtitle={t.waypoints.logBook.subtitle}
      icon={<LogBookWaypointIcon />}
    >
      <Reveal>
        <p className="max-w-2xl text-[1.05rem] leading-relaxed text-mist">
          {t.profile.summary}
        </p>
      </Reveal>

      <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2">
        {t.logBook.map((entry, i) => (
          <Reveal key={entry.id} delay={i * 100}>
            <article
              className={`group relative bg-parchment p-5 pt-8 text-poster-ink shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1.5 sm:p-7 sm:pt-9 ${TILT_CLASSES[i % TILT_CLASSES.length]}`}
            >
              {/* pin heads, top corners */}
              <span className="absolute -top-1.5 left-7 h-3 w-3 rounded-full bg-poster-ink/80 shadow-sm sm:left-9" />
              <span className="absolute -top-1.5 right-7 h-3 w-3 rounded-full bg-poster-ink/80 shadow-sm sm:right-9" />

              {/* aged-paper mottling */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 18% 22%, rgba(0,0,0,0.06), transparent 38%), radial-gradient(circle at 85% 78%, rgba(0,0,0,0.05), transparent 35%), radial-gradient(circle at 70% 15%, rgba(0,0,0,0.04), transparent 30%)",
                }}
              />

              <div className="relative border-[3px] border-double border-poster-ink/70 p-4 sm:p-6">
                <div className="text-center">
                  <p className="font-mono text-[0.6rem] tracking-[0.35em] text-poster-ink/50">
                    &#10022; &#10022; &#10022;
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-black tracking-[0.14em] text-poster-ink sm:text-4xl">
                    {t.ui.wantedLabel}
                  </h3>
                  <div className="mx-auto mt-2 h-px w-20 bg-poster-ink/40" />
                </div>

                <div className="mt-5 flex gap-4 sm:gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center border-2 border-poster-ink/50 bg-poster-ink/[0.06] p-2.5 sm:h-20 sm:w-20">
                    <WantedSilhouette className="h-full w-full text-poster-ink/60" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-lg leading-tight text-poster-ink sm:text-xl">
                      {entry.role}
                    </h4>
                    <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-wide text-poster-ink/70">
                      {entry.org}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-wide text-poster-ink/50">
                      {entry.period} &middot; {entry.bearing}
                    </p>
                  </div>
                </div>

                <div className="my-5 border-t border-dashed border-poster-ink/30" />

                <ul className="space-y-2">
                  {entry.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex gap-2.5 text-[0.85rem] leading-relaxed text-poster-ink/90"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-poster-ink/50" />
                      {point}
                    </li>
                  ))}
                </ul>

                {entry.stack && (
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-poster-ink/30 pt-4">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] border border-poster-ink/40 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-wide text-poster-ink/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Waypoint>
  );
}
