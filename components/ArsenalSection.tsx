"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Waypoint } from "./Waypoint";
import { Reveal } from "./Reveal";
import { CannonIcon } from "./icons";
import { useLanguage } from "@/lib/LanguageContext";
import { useInView } from "@/lib/useInView";
import { techIcons } from "@/lib/techIcons";

// Time between the start of each category's wave (Languages -> Frontend ->
// Backend -> Data & Storage -> Cloud & DevOps -> Practice & Tooling).
const GROUP_STAGGER_MS = 260;
// Time between consecutive items inside the same category.
const ITEM_STAGGER_MS = 110;

function SkillPill({ item, delayMs }: { item: string; delayMs: number }) {
  const Icon = techIcons[item];
  const delay = `${delayMs}ms`;

  return (
    <span className="group relative inline-flex items-center justify-center overflow-hidden rounded-sm bg-ink-3/50 px-2.5 py-1.5 text-sm text-foam/90 transition-colors duration-200 hover:bg-ink-3 hover:text-gold">
      {/* invisible sizer — reserves the pill's true width/height in normal flow */}
      <span className="invisible whitespace-nowrap">{item}</span>

      {/* text face */}
      <span
        className="absolute inset-0 flex items-center justify-center whitespace-nowrap animate-flip-text motion-reduce:animate-none group-hover:[animation-play-state:paused]"
        style={{ animationDelay: delay }}
      >
        {item}
      </span>

      {/* icon face */}
      {Icon && (
        <span
          className="absolute inset-0 flex items-center justify-center animate-flip-icon motion-reduce:hidden group-hover:[animation-play-state:paused]"
          style={{ animationDelay: delay }}
        >
          <Icon aria-hidden="true" className="h-4 w-4 text-gold" />
        </span>
      )}
    </span>
  );
}

function ArsenalWaypointIcon() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [fireKey, setFireKey] = useState(0);

  useEffect(() => {
    if (inView) setFireKey((k) => k + 1);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-ink-3 bg-ink-2 text-gold shadow-sm"
    >
      <CannonIcon className="h-6 w-6" />
      <AnimatePresence>
        {inView && (
          <motion.span
            key={fireKey}
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={{ opacity: 0, x: 20, y: -13, scale: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute right-0.5 top-1.5 h-1.5 w-1.5 rounded-full bg-gold"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export function ArsenalSection() {
  const { t } = useLanguage();

  return (
    <Waypoint
      id="arsenal"
      bearing={t.waypoints.arsenal.bearing}
      title={t.waypoints.arsenal.title}
      subtitle={t.waypoints.arsenal.subtitle}
      icon={<ArsenalWaypointIcon />}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.arsenal.map((group, groupIndex) => (
          <Reveal key={group.id} delay={groupIndex * 70}>
            <div className="h-full rounded-md border border-ink-3/70 bg-ink-2/40 p-6">
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-gold/80">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item, itemIndex) => (
                  <SkillPill
                    key={item}
                    item={item}
                    delayMs={
                      groupIndex * GROUP_STAGGER_MS + itemIndex * ITEM_STAGGER_MS
                    }
                  />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Waypoint>
  );
}
