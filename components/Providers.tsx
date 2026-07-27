"use client";

import { MotionConfig } from "motion/react";
import { LanguageProvider } from "@/lib/LanguageContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      {/* reducedMotion="user": every Motion component in the tree respects
          the OS-level "reduce motion" preference automatically. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageProvider>
  );
}
