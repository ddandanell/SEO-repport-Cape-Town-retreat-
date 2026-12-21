"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { InlineHtml } from "@/components/BrandPrimitives";
import { cn } from "@/lib/utils";

interface DayData {
  id: string;
  label: string;
  titleHtml: string;
  items: { time: string; title: string; bodyHtml: string }[];
}

/**
 * Corporate Retreats 3-day agenda tabs (shadcn-style segmented control).
 * Renders cleanly with Motion state transition and keeps JS-friendly markup.
 */
export function CorporateDayTabs({
  ariaLabel,
  leadHtmls,
  days,
  isDark = false,
}: {
  ariaLabel: string;
  leadHtmls: string[];
  days: DayData[];
  isDark?: boolean;
}) {
  const [active, setActive] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-5">
      {leadHtmls.map((h, i) => (
        <InlineHtml key={i} as="p" html={h} />
      ))}

      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          "inline-flex w-full max-w-[420px] gap-1 rounded-full border p-1",
          isDark
            ? "border-[#f2ede4]/20 bg-[#f2ede4]/8"
            : "border-[#11241d]/14 bg-[#11241d]/[0.06]"
        )}
      >
        {days.map((d, idx) => {
          const on = idx === active;
          return (
            <button
              key={d.id}
              id={`pick${idx}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={d.id}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(idx)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") setActive((idx + 1) % days.length);
                else if (e.key === "ArrowLeft") setActive((idx + days.length - 1) % days.length);
                else if (e.key === "Home") setActive(0);
                else if (e.key === "End") setActive(days.length - 1);
              }}
              className={cn(
                "min-h-[44px] flex-1 rounded-full px-3 text-[14px] font-semibold transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.97]",
                on
                  ? "bg-[#d6e69c] text-[#0b1511] shadow-[0_2px_10px_rgba(5,27,22,0.18)]"
                  : isDark
                  ? "text-[#f2ede4] hover:bg-[#f2ede4]/10"
                  : "text-[#11241d] hover:bg-[#11241d]/8"
              )}
            >
              {d.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {days.map((day, idx) => {
          const isActive = idx === active;
          return (
            <div
              key={day.id}
              id={day.id}
              role="tabpanel"
              aria-labelledby={`pick${idx}`}
              hidden={!isActive}
              className="space-y-4"
            >
              <motion.div
                key={isActive ? `${day.id}-open` : `${day.id}-closed`}
                initial={prefersReduced || !isActive ? false : { opacity: 0.4, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <InlineHtml
                  as="h3"
                  html={day.titleHtml}
                  className={cn("pt-2", isDark ? "text-[#f6f2ea]" : "text-[#11241d]")}
                />
                <ol
                  className={cn(
                    "divide-y border-t",
                    isDark ? "divide-[#f2ede4]/16 border-[#f2ede4]/16" : "divide-[#11241d]/14 border-[#11241d]/14"
                  )}
                >
                  {day.items.map((item) => (
                    <li
                      key={item.time + item.title}
                      className="grid gap-1.5 py-4 sm:grid-cols-[112px_1fr] sm:gap-5"
                    >
                      <span
                        className={cn(
                          "font-mono text-[13px] font-semibold tracking-[0.04em] tabular-nums",
                          isDark ? "text-[#d6e69c]" : "text-[#224e3e]"
                        )}
                      >
                        {item.time}
                      </span>
                      <div>
                        <strong className="block font-serif text-[21px] leading-[1.2] font-normal">
                          {item.title}
                        </strong>
                        <InlineHtml
                          as="p"
                          html={item.bodyHtml}
                          className="mt-1.5 text-[15.5px] leading-[1.58] opacity-90"
                        />
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
