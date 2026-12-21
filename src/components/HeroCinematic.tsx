"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Magnet from "@/components/Magnet";
import { BrandAurora } from "@/components/BrandAurora";
import { Spotlight } from "@/components/ui/spotlight";
import { VillaPicture } from "@/components/VillaPicture";
import { InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";
import type { ShotMeta } from "@/lib/site-data";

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
  shot: ShotMeta;
}

/**
 * Full-screen cinematic hero for every page, phone and desktop.
 * Scroll-linked depth is driven by --hero-progress (0 to 1) from a tiny
 * passive rAF listener. Above-the-fold image and headline stay visible at y=0.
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
  shot,
}: HeroCinematicProps) {
  const heroRef = useRef<HTMLElement>(null);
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

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cssScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");
    let raf = 0;
    let listening = false;

    const setProgress = (value: number) => {
      hero.style.setProperty("--hero-progress", value.toFixed(4));
    };

    const clearInlineProgress = () => {
      hero.style.removeProperty("--hero-progress");
    };

    const update = () => {
      raf = 0;
      if (reduceMotion.matches) {
        setProgress(0);
        return;
      }
      const height = Math.max(1, hero.offsetHeight);
      const y = window.scrollY;
      const inView = y < height + window.innerHeight * 0.12;
      if (!inView) {
        setProgress(y <= 0 ? 0 : 1);
        return;
      }
      const progress = Math.min(1, Math.max(0, y / height));
      setProgress(progress);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const start = () => {
      if (cssScrollTimeline || listening) return;
      listening = true;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      onScroll();
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (cssScrollTimeline) {
          if (reduceMotion.matches) setProgress(0);
          else clearInlineProgress();
          return;
        }
        if (visible && !reduceMotion.matches) start();
        else {
          stop();
          if (reduceMotion.matches) setProgress(0);
          else update();
        }
      },
      { rootMargin: "12% 0px 12% 0px", threshold: 0 }
    );

    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        setProgress(0);
      } else if (cssScrollTimeline) {
        clearInlineProgress();
      } else {
        start();
      }
    };

    if (cssScrollTimeline && !reduceMotion.matches) clearInlineProgress();
    else setProgress(0);
    io.observe(hero);
    reduceMotion.addEventListener("change", onMotionChange);
    if (!cssScrollTimeline && !reduceMotion.matches) start();

    return () => {
      io.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      stop();
    };
  }, []);

  return (
    <section ref={heroRef} className="rp-hero rp-grain rp-dark-surface">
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
        <div aria-hidden="true" className="rp-hero-veil pointer-events-none absolute inset-0 z-[2]" />

        <BrandAurora variant="hero" className="z-[3] hidden sm:block" />

        <Spotlight
          className="-top-40 left-0 z-[3] hidden opacity-0 md:left-48 md:-top-20 lg:block"
          fill="#e8f3bd"
        />

        <div aria-hidden="true" className="rp-hero-frame" />

        <div className="rp-wrap rp-hero-copy relative z-10">
          <SectionEyebrow dark ruled className="rp-hero-kicker">
            {tag}
          </SectionEyebrow>

          <h1 className="rp-hero-title font-serif font-[360] tracking-[-0.052em] text-[#f6f2ea]">
            {titleLineA}{" "}
            <em className="mt-0.5 block font-[340] text-[#e8f3bd] italic">{titleLineB}</em>
          </h1>

          <InlineHtml
            as="p"
            html={introHtml}
            className="rp-prose rp-prose-dark rp-hero-lead"
          />

          <div className="rp-hero-actions">
            <Magnet padding={55} magnetStrength={4} maxOffset={8}>
              <a
                href={ctaHref}
                className="rp-hero-cta group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[#d6e69c] py-3.5 font-semibold text-[#0b1511] no-underline shadow-[0_12px_32px_-8px_rgba(214,230,156,0.45)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#e8f3bd] hover:shadow-[0_16px_40px_-8px_rgba(232,243,189,0.5)] active:scale-[0.97]"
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

            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="rp-hero-secondary rp-link-u inline-flex max-w-full items-center px-1 text-left font-semibold text-[#f6f2ea] hover:text-[#e8f3bd]"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>

        <div className="rp-wrap rp-hero-edge relative z-10">
          <a
            href={exploreHref}
            aria-label={exploreLabel}
            className="group inline-flex min-h-[46px] min-w-[46px] items-center gap-3 text-[10.5px] font-semibold tracking-[0.16em] text-[#f2ede4] uppercase no-underline"
          >
            <span className="rp-hero-cue inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#f2ede4]/45 transition-[background-color] duration-200 group-hover:bg-[#f2ede4]/12">
              <ArrowDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="hidden sm:inline">{exploreLabel}</span>
          </a>

          <div className="inline-flex min-w-0 items-center gap-2.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#f2ede4]/90 uppercase tabular-nums">
            <span className="hidden font-mono text-[10.5px] tracking-[0.08em] text-[#e8f3bd] sm:inline">
              {coords}
            </span>
            <span aria-hidden="true" className="hidden opacity-50 sm:inline">
              ·
            </span>
            <span className="truncate">{place}</span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <time id="clock">{clockText}</time>
          </div>
        </div>
    </section>
  );
}
