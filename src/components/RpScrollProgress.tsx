"use client";

import { ScrollProgress } from "@/components/ui/scroll-progress";

/**
 * Recipe #16 — Thin 2px brand-colored reading progress bar (Magic UI Scroll Progress).
 */
export function RpScrollProgress() {
  return (
    <ScrollProgress
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2.5px] bg-gradient-to-r from-[#d6e69c] via-[#e8f3bd] to-[#b5cc72] motion-reduce:hidden"
    />
  );
}
