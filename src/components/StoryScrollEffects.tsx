"use client";

import { useEffect } from "react";

/**
 * Tiny desktop-only client island that dynamically loads GSAP + ScrollTrigger
 * to run Recipe #13 (GPU clip-path aperture image reveal) and Recipe #2/#14
 * (staggered editorial step reveals). Mobile & reduced-motion load 0 KB.
 */
export function StoryScrollEffects({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (prefersReduced || !isDesktop) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const run = async () => {
      const section = document.getElementById(sectionId);
      if (!section) return;
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const media = section.querySelector("[data-story-media]");
        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(6% 0% 0% 0% round 14px)", scale: 1.03 },
            {
              clipPath: "inset(0% 0% 0% 0% round 14px)",
              scale: 1,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "clipPath,transform",
              scrollTrigger: {
                trigger: media,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        const rows = section.querySelectorAll("[data-story-step]");
        if (rows.length > 0) {
          gsap.from(rows, {
            y: 16,
            opacity: 0.85,
            duration: 0.48,
            stagger: 0.07,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });
        }
      }, section);

      revert = () => ctx.revert();
    };

    const timer = window.setTimeout(() => {
      void run();
    }, 150);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      revert?.();
    };
  }, [sectionId]);

  return null;
}
