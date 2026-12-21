"use client";

import { useEffect } from "react";

/**
 * Native-scroll section reveals. Content stays visible until JS opts in.
 * Uses transform/opacity only, and yields fully to prefers-reduced-motion.
 */
export function SereneScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const root = document.documentElement;
    root.classList.add("rp-motion");

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("main > :not(.rp-hero), footer")
    );

    nodes.forEach((node, index) => {
      node.classList.add("rp-reveal");
      node.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 40}ms`);
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-inview");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    nodes.forEach((node, index) => {
      const rect = node.getBoundingClientRect();
      // Keep the first curtain section visible so the hero-to-body handoff never blanks.
      if (index === 0 || rect.top < window.innerHeight * 1.02) {
        node.classList.add("is-inview");
      } else {
        io.observe(node);
      }
    });

    const onMotionChange = () => {
      if (!reduceMotion.matches) return;
      root.classList.remove("rp-motion");
      nodes.forEach((node) => node.classList.add("is-inview"));
      io.disconnect();
    };
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      io.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      root.classList.remove("rp-motion");
      nodes.forEach((node) => {
        node.classList.remove("rp-reveal", "is-inview");
        node.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
