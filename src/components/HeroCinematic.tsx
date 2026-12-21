"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { VillaPicture } from "@/components/VillaPicture";
import { InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";
import type { ShotMeta } from "@/lib/site-data";

interface HeroHighlight {
  value: string;
  label: string;
}

interface HeroCinematicProps {
  pageIndex: number;
  lang: "en" | "id";
  tag: string;
  titleLineA: string;
  titleLineB: string;
  introHtml: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  exploreLabel: string;
  exploreHref?: string;
  coords: string;
  place: string;
  highlights?: HeroHighlight[];
  shot: ShotMeta;
}

/**
 * Full-viewport editorial hero: photography commands the frame,
 * typography sits with clean authority, and operational facts anchor
 * the lower architectural hairline instead of floating glass boxes.
 */
export function HeroCinematic({
  pageIndex,
  lang,
  tag,
  titleLineA,
  titleLineB,
  introHtml,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  exploreLabel,
  exploreHref = "#overview",
  coords,
  place,
  highlights = [],
  shot,
}: HeroCinematicProps) {
  const [clockText, setClockText] = useState("WITA");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Makassar",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setClockText(`${fmt.format(new Date())} WITA`);
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="rp-hero rp-grain rp-dark-surface">
      <div className="rp-hero-media pointer-events-none absolute inset-0 z-0 h-full w-full">
        <VillaPicture
          shot={shot}
          pageIndex={pageIndex}
          shotIndex={0}
          lang={lang}
          priority
          sizes="100vw"
          className="block h-full w-full"
          imgClassName="rp-hero-img block h-full w-full object-cover object-[52%_center]"
        />
      </div>

      <div aria-hidden="true" className="rp-hero-scrim pointer-events-none absolute inset-0 z-[1]" />

      {/* Main editorial headline & CTA composition */}
      <div className="rp-wrap relative z-10 my-auto w-full">
        <div className="max-w-[780px]">
          <SectionEyebrow dark ruled className="rp-hero-kicker">
            {tag}
          </SectionEyebrow>

          <h1 className="rp-hero-title font-serif font-[360] text-[#f6f2ea]">
            {titleLineA}{" "}
            <em className="mt-0.5 block font-[340] text-[#e8f3bd] italic">{titleLineB}</em>
          </h1>

          <InlineHtml
            as="p"
            html={introHtml}
            className="rp-prose rp-prose-dark rp-hero-lead"
          />

          <div className="rp-hero-actions">
            <a
              href={ctaHref}
              className="rp-hero-cta group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#d6e69c] py-3 font-semibold text-[#0b1511] no-underline transition-[background-color,transform] duration-200 hover:bg-[#e8f3bd] active:scale-[0.98] sm:w-auto"
            >
              <span>{ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>

            {secondaryLabel && secondaryHref && (
              secondaryHref.startsWith("#") ? (
                <a
                  href={secondaryHref}
                  className="rp-hero-secondary inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f2ede4]/38 bg-[#0b1511]/30 px-6 font-medium text-[#f6f2ea] no-underline backdrop-blur-sm transition-[background-color,border-color,color] duration-200 hover:border-[#e8f3bd]/70 hover:bg-[#f2ede4]/10 hover:text-[#e8f3bd] sm:w-auto"
                >
                  {secondaryLabel}
                </a>
              ) : (
                <Link
                  href={secondaryHref}
                  className="rp-hero-secondary inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f2ede4]/38 bg-[#0b1511]/30 px-6 font-medium text-[#f6f2ea] no-underline backdrop-blur-sm transition-[background-color,border-color,color] duration-200 hover:border-[#e8f3bd]/70 hover:bg-[#f2ede4]/10 hover:text-[#e8f3bd] sm:w-auto"
                >
                  {secondaryLabel}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Architectural bottom specification strip */}
      <div className="rp-wrap relative z-10 w-full">
        <div className="rp-hero-edge flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          {highlights.length > 0 && (
            <dl className="grid grid-cols-3 gap-2.5 sm:gap-8 lg:flex lg:items-baseline lg:gap-10">
              {highlights.map((item) => (
                <div key={item.value} className="min-w-0">
                  <dt className="font-serif text-[16px] leading-tight font-[360] tracking-[-0.02em] text-[#e8f3bd] min-[375px]:text-[19px] sm:text-[22px] tabular-nums">
                    {item.value}
                  </dt>
                  <dd className="mt-0.5 text-[11px] leading-[1.32] text-[#f2ede4]/82 sm:text-[12.5px]">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-[#f2ede4]/14 pt-2.5 lg:justify-end lg:border-0 lg:pt-0">
            <a
              href={exploreHref}
              aria-label={exploreLabel}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-[10.5px] font-semibold tracking-[0.16em] text-[#f2ede4] uppercase whitespace-nowrap no-underline transition-colors hover:text-[#e8f3bd]"
            >
              <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#f2ede4]/38 transition-colors duration-200 group-hover:border-[#e8f3bd] group-hover:bg-[#f2ede4]/10">
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="hidden sm:inline">{exploreLabel}</span>
            </a>

            <div className="inline-flex min-w-0 items-center gap-2 text-[10.5px] font-semibold tracking-[0.14em] text-[#f2ede4]/85 uppercase whitespace-nowrap tabular-nums">
              <span className="hidden font-mono text-[10.5px] tracking-[0.08em] text-[#e8f3bd] xl:inline">
                {coords}
              </span>
              <span aria-hidden="true" className="hidden opacity-45 xl:inline">
                ·
              </span>
              <span>{place}</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <time id="clock">{clockText}</time>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
