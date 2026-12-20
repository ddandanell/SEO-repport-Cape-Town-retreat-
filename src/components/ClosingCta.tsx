"use client";

import { ArrowRight } from "lucide-react";
import { BrandAurora } from "@/components/BrandAurora";
import Magnet from "@/components/Magnet";
import { BrandMark, InlineHtml } from "@/components/BrandPrimitives";

export function ClosingCta({
  markSvg,
  coords,
  place,
  title,
  textHtml,
  ctaLabel,
  ctaHref,
}: {
  markSvg: string;
  coords: string;
  place: string;
  title: string;
  textHtml: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section
      className="rp-grain rp-dark-surface relative overflow-hidden bg-[#0b1511] py-[clamp(72px,9vw,144px)] text-[#f2ede4]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 65% 75% at 50% 0%, rgba(35,71,57,0.42) 0%, transparent 72%)",
      }}
    >
      <BrandAurora variant="closing" className="opacity-70" />
      <div className="rp-wrap relative z-10 flex flex-col items-start gap-5">
        <BrandMark svgMarkup={markSvg} className="h-[52px] w-[58px] text-[#d6e69c]" />
        <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#d6e69c] uppercase tabular-nums">
          {coords} &nbsp;·&nbsp; {place}
        </span>
        <h2 className="max-w-[16ch] font-serif text-[clamp(38px,5.4vw,82px)] leading-[0.98] font-[360] tracking-[-0.04em] text-[#f6f2ea]">
          {title}
        </h2>
        <InlineHtml
          as="p"
          html={textHtml}
          className="rp-prose rp-prose-dark max-w-[56ch] text-[16.5px] leading-[1.6] text-[#cfc7ba] sm:text-[18.5px]"
        />
        <div className="pt-2">
          <Magnet padding={48} magnetStrength={4} maxOffset={8}>
            <a
              href={ctaHref}
              className="group relative inline-flex min-h-[54px] items-center justify-center gap-3 overflow-hidden rounded-full bg-[#d6e69c] px-8 py-3 text-[15px] font-semibold text-[#0b1511] no-underline shadow-[0_14px_36px_-8px_rgba(214,230,156,0.42)] transition-[background-color,transform,box-shadow] duration-200 hover:bg-[#e8f3bd] active:scale-[0.97]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
              />
              <span className="relative z-10">{ctaLabel}</span>
              <ArrowRight
                className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
