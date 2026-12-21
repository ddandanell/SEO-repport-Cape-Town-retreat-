"use client";

import { useEffect, type ReactNode } from "react";

/**
 * Native momentum scrolling on every device. In-page anchors ease with the
 * browser's own smooth scroll, and reduced-motion jumps instantly.
 * No wheel or touch hijacking.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;

      if (hash === "#top") {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: reduceMotion.matches ? "auto" : "smooth",
        });
        return;
      }

      const el = document.querySelector(hash);
      if (!(el instanceof HTMLElement)) return;
      event.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({
        top,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
      history.replaceState(null, "", hash);
    };

    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, []);

  return <>{children}</>;
}
