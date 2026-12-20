"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

interface SafeNumberTickerProps extends ComponentPropsWithoutRef<"span"> {
  value: number;
  startValue?: number;
  delay?: number;
  decimalPlaces?: number;
}

function formatNumber(value: number, decimalPlaces: number) {
  return Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(value.toFixed(decimalPlaces)));
}

/**
 * SSR-safe NumberTicker:
 * Renders the final target value in the server HTML so JS-off & reduced-motion
 * always display exact facts, then counts up cleanly with exact target snap.
 */
export function SafeNumberTicker({
  value,
  startValue = 0,
  delay = 0.04,
  className,
  decimalPlaces = 0,
  ...props
}: SafeNumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();
  const hasAnimated = useRef(false);
  const motionValue = useMotionValue(startValue);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 170 });
  const isInView = useInView(ref, { once: true, margin: "0px 0px -30px 0px" });

  useEffect(() => {
    if (!isInView || prefersReduced || hasAnimated.current) return;
    hasAnimated.current = true;
    if (ref.current) {
      ref.current.textContent = formatNumber(startValue, decimalPlaces);
    }
    const timer = setTimeout(() => {
      motionValue.set(value);
    }, delay * 1000);
    const snapTimer = setTimeout(() => {
      if (ref.current) {
        ref.current.textContent = formatNumber(value, decimalPlaces);
      }
    }, 900);
    return () => {
      clearTimeout(timer);
      clearTimeout(snapTimer);
    };
  }, [isInView, prefersReduced, startValue, value, delay, decimalPlaces, motionValue]);

  useEffect(() => {
    if (prefersReduced) return;
    return springValue.on("change", (latest) => {
      if (!ref.current || !hasAnimated.current) return;
      if (Math.abs(latest - value) < 0.6) {
        ref.current.textContent = formatNumber(value, decimalPlaces);
      } else {
        ref.current.textContent = formatNumber(latest, decimalPlaces);
      }
    });
  }, [springValue, decimalPlaces, value, prefersReduced]);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)} {...props}>
      {formatNumber(value, decimalPlaces)}
    </span>
  );
}
