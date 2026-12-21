"use client";

import { useEffect } from "react";

/**
 * Native-scroll section reveals. Content stays visible until JS opts in.
 * Uses transform/opacity only, and yields fully to prefers-reduced-motion.
 * Fast scrolls and anchor jumps still reveal any block that has entered view.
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
      node.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 60}ms`);
    });

    const reveal = (node: HTMLElement) => {
      node.classList.add("is-inview");
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 }
    );

    const revealVisibleOrPassed = () => {
      const limit = window.innerHeight * 0.92;
      nodes.forEach((node) => {
        if (node.classList.contains("is-inview")) return;
        const rect = node.getBoundingClientRect();
        if (rect.top < limit) {
          reveal(node);
          io.unobserve(node);
        }
      });
    };

    nodes.forEach((node, index) => {
      const rect = node.getBoundingClientRect();
      // Keep the first curtain section visible so the hero-to-body handoff never blanks.
      if (index === 0 || rect.top < window.innerHeight * 1.02) {
        reveal(node);
      } else {
        io.observe(node);
      }
    });

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        revealVisibleOrPassed();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const safety = window.setTimeout(revealVisibleOrPassed, 1400);

    const onMotionChange = () => {
      if (!reduceMotion.matches) return;
      root.classList.remove("rp-motion");
      nodes.forEach((node) => reveal(node));
      io.disconnect();
    };
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(safety);
      if (raf) window.cancelAnimationFrame(raf);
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
