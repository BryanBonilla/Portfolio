"use client";

import { useEffect, useRef, useState } from "react";

/** Tracks whether an element is in the viewport, both ways (enter AND
 * exit) — used for waypoint symbols that should animate open/fire/spin
 * while their section is on screen, and settle back down once it isn't. */
export function useInView<T extends HTMLElement>(threshold = 0.4) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
