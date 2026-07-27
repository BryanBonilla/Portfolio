"use client";

import { Waypoint } from "./Waypoint";
import { TreasureChestIcon } from "./icons";
import { DevilFruitGrid } from "./DevilFruitGrid";
import { useLanguage } from "@/lib/LanguageContext";
import { useInView } from "@/lib/useInView";

function TreasuresWaypointIcon() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-3 bg-ink-2 text-gold shadow-sm"
    >
      <TreasureChestIcon open={inView} className="h-6 w-6" />
    </div>
  );
}

export function TreasuresSection() {
  const { t } = useLanguage();

  return (
    <Waypoint
      id="treasures"
      bearing={t.waypoints.treasures.bearing}
      title={t.waypoints.treasures.title}
      subtitle={t.waypoints.treasures.subtitle}
      icon={<TreasuresWaypointIcon />}
    >
      <DevilFruitGrid />
    </Waypoint>
  );
}
