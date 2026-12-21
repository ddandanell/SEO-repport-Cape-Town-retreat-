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
  highlights = [],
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

      <div className="rp-wrap rp-hero-copy relative z-10 my-auto w-full">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.28fr)_minmax(290px,0.72fr)] lg:items-end lg:gap-12 xl:gap-16">
          <div className="min-w-0">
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
              <Magnet
                padding={55}
                magnetStrength={4}
                maxOffset={8}
                wrapperClassName="w-full sm:w-auto"
                innerClassName="w-full sm:w-auto"
              >
                <a
                  href={ctaHref}
                  className="rp-hero-cta group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#d6e69c] py-3.5 font-semibold text-[#0b1511] no-underline shadow-[0_14px_36px_-8px_rgba(214,230,156,0.48)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#e8f3bd] hover:shadow-[0_18px_44px_-8px_rgba(232,243,189,0.55)] active:scale-[0.97] sm:w-auto"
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
                secondaryHref.startsWith("#") ? (
                  <a
                    href={secondaryHref}
                    className="rp-hero-secondary inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f2ede4]/32 bg-[#0b1511]/40 px-6 font-semibold text-[#f6f2ea] no-underline backdrop-blur-md transition-[background-color,border-color,color,transform] duration-200 hover:border-[#e8f3bd]/60 hover:bg-[#f2ede4]/12 hover:text-[#e8f3bd] active:scale-[0.97] sm:w-auto"
                  >
                    {secondaryLabel}
                  </a>
                ) : (
                  <Link
                    href={secondaryHref}
                    className="rp-hero-secondary inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f2ede4]/32 bg-[#0b1511]/40 px-6 font-semibold text-[#f6f2ea] no-underline backdrop-blur-md transition-[background-color,border-color,color,transform] duration-200 hover:border-[#e8f3bd]/60 hover:bg-[#f2ede4]/12 hover:text-[#e8f3bd] active:scale-[0.97] sm:w-auto"
                  >
                    {secondaryLabel}
                  </Link>
                )
              )}
            </div>
          </div>

          {highlights.length > 0 && (
            <>
              {/* Desktop glassmorphic architectural highlights card */}
              <div className="hidden lg:block">
                <div className="rounded-2xl border border-[#f2ede4]/18 bg-[#0b1511]/58 p-6 backdrop-blur-md shadow-[0_24px_60px_-18px_rgba(0,0,0,0.48)]">
                  <div className="mb-4 flex items-center justify-between border-b border-[#f2ede4]/14 pb-3">
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#d6e69c] uppercase">
                      {place}
                    </span>
                    <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#f2ede4]/70">
                      {coords}
                    </span>
                  </div>
                  <dl className="divide-y divide-[#f2ede4]/12">
                    {highlights.map((item) => (
                      <div
                        key={item.value}
                        className="flex items-baseline justify-between gap-4 py-3 first:pt-1 last:pb-0"
                      >
                        <dt className="font-serif text-[26px] leading-none font-[360] tracking-[-0.03em] text-[#e8f3bd] tabular-nums">
                          {item.value}
                        </dt>
                        <dd className="text-right text-[13.5px] leading-snug text-[#f6f2ea]/88">
                          {item.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Mobile compact 3-column strip so the hero fills the viewport cleanly */}
              <dl className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-[#f2ede4]/16 bg-[#0b1511]/55 p-3 backdrop-blur-md lg:hidden">
                {highlights.map((item) => (
                  <div key={item.value} className="min-w-0 text-center">
                    <dt className="font-serif text-[20px] leading-tight font-[360] tracking-[-0.02em] text-[#e8f3bd] tabular-nums">
                      {item.value}
                    </dt>
                    <dd className="mt-0.5 text-[11px] leading-[1.25] text-[#f6f2ea]/85">
                      {item.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>

      <div className="rp-wrap rp-hero-edge relative z-10 w-full">
        <a
          href={exploreHref}
          aria-label={exploreLabel}
          className="group inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-3 text-[10.5px] font-semibold tracking-[0.16em] text-[#f2ede4] uppercase whitespace-nowrap no-underline"
        >
          <span className="rp-hero-cue inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#f2ede4]/45 transition-[background-color] duration-200 group-hover:bg-[#f2ede4]/12">
            <ArrowDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{exploreLabel}</span>
        </a>

        <div className="inline-flex min-w-0 items-center gap-2 text-[10.5px] font-semibold tracking-[0.14em] text-[#f2ede4]/90 uppercase whitespace-nowrap tabular-nums">
          <span className="hidden font-mono text-[10.5px] tracking-[0.08em] text-[#e8f3bd] md:inline">
            {coords}
          </span>
          <span aria-hidden="true" className="hidden opacity-50 md:inline">
            ·
          </span>
          <span>{place}</span>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <time id="clock">{clockText}</time>
        </div>
      </div>
    </section>
  );
}
