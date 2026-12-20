"use client";

import { useEffect, type ReactNode } from "react";

/**
 * Recipe #4 — Lenis smooth scroll on desktop fine-pointers only, synced with
 * GSAP ScrollTrigger. Dynamically imported so mobile devices load 0 KB of Lenis/GSAP.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktopFine = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    if (prefersReduced || !isDesktopFine) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const init = async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      await import("lenis/dist/lenis.css");
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1,
      });

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const onAnchorClick = (e: MouseEvent) => {
        const target = (e.target as HTMLElement | null)?.closest(
          'a[href^="#"]'
        ) as HTMLAnchorElement | null;
        if (!target) return;
        const hash = target.getAttribute("href");
        if (!hash || hash === "#") return;
        if (hash === "#top") {
          e.preventDefault();
          lenis.scrollTo(0, { duration: 0.9 });
          return;
        }
        const el = document.querySelector(hash);
        if (el instanceof HTMLElement) {
          e.preventDefault();
          lenis.scrollTo(el, { offset: -84, duration: 0.95 });
          history.replaceState(null, "", hash);
        }
      };
      document.addEventListener("click", onAnchorClick);

      cleanup = () => {
        document.removeEventListener("click", onAnchorClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    const timer = window.setTimeout(() => {
      void init();
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, []);

  return <>{children}</>;
}
