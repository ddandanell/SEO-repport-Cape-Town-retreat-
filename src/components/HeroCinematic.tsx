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
  coords: string;
  place: string;
  shot: ShotMeta;
}

/**
 * Cinematic Hero combining 5 Wow recipes with mobile-first LCP protection:
 * - Recipe #1: GSAP SplitText line/word rise reveal (dynamically imported after paint on >= 768px)
 * - Recipe #3: Desktop-only GSAP ScrollTrigger parallax depth on hero photograph
 * - Recipe #5: React Bits Magnet pull on primary CTA
 * - Recipe #8: Brand-tuned Aurora background (Volcanic Obsidian / Pine / muted Gilt)
 * - Recipe #10: Aceternity Spotlight ambient beam
 * - Recipe #15: Shimmer glint hover on primary lime CTA button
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
  coords,
  place,
  shot,
}: HeroCinematicProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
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
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTabletOrUp = window.matchMedia("(min-width: 768px)").matches;
    if (prefersReduced || !isTabletOrUp) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    const boot = async () => {
      const [{ default: gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
      ]);
      if (cancelled || !heroRef.current) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const ctx = gsap.context(() => {
        if (headingRef.current) {
          const split = SplitText.create(headingRef.current, { type: "words,lines" });
          gsap.from(split.words, {
            y: 20,
            opacity: 0.88,
            duration: 0.62,
            ease: "power3.out",
            stagger: 0.04,
            clearProps: "transform,opacity",
          });
        }

        if (window.matchMedia("(min-width: 1024px)").matches && bgRef.current && heroRef.current) {
          gsap.to(bgRef.current, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }, heroRef);

      revert = () => ctx.revert();
    };

    const timer = window.setTimeout(() => {
      void boot();
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      revert?.();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="rp-hero rp-grain rp-dark-surface relative isolate flex min-h-[min(92svh,760px)] flex-col justify-between overflow-hidden bg-[#0b1511] pt-[calc(var(--header-h)+28px)] pb-6 text-[#f6f2ea] lg:min-h-[clamp(640px,88svh,920px)] lg:pt-[calc(var(--header-h)+clamp(40px,6vh,80px))] lg:pb-8"
    >
      {/* Full-bleed background photograph with desktop ScrollTrigger parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full will-change-transform"
      >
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

      {/* Editorial obsidian gradient scrim ensuring > 10:1 text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,17,13,0.78) 0%, rgba(6,17,13,0.28) 28%, rgba(6,17,13,0.28) 56%, rgba(8,20,16,0.92) 100%), linear-gradient(96deg, rgba(7,19,15,0.88) 0%, rgba(7,19,15,0.52) 48%, rgba(7,19,15,0.14) 86%)",
        }}
      />

      {/* Brand Aurora subtle atmospheric wash (desktop + reduced-motion safe) */}
      <BrandAurora variant="hero" className="z-[2] hidden sm:block" />

      {/* Aceternity Spotlight ambient warm-gilt ray */}
      <Spotlight
        className="-top-40 left-0 z-[2] hidden opacity-0 md:left-48 md:-top-20 lg:block"
        fill="#e8f3bd"
      />

      {/* Architectural hairline perimeter frame (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[clamp(18px,2.8vw,40px)] bottom-5 top-[calc(var(--header-h)+18px)] z-[3] hidden rounded-[4px] border border-[#f2ede4]/18 lg:block"
      />

      {/* Main hero content */}
      <div className="rp-wrap relative z-10 my-auto">
        <SectionEyebrow dark ruled className="mb-5 text-[10.5px] sm:text-[11px]">
          {tag}
        </SectionEyebrow>

        <h1
          ref={headingRef}
          className="max-w-[14ch] font-serif font-[360] tracking-[-0.042em] text-[#f6f2ea]"
        >
          {titleLineA}{" "}
          <em className="mt-0.5 block font-[340] text-[#e8f3bd] italic">{titleLineB}</em>
        </h1>

        <InlineHtml
          as="p"
          html={introHtml}
          className="rp-prose rp-prose-dark mt-5 mb-7 max-w-[min(46ch,100%)] text-[16px] leading-[1.55] text-[#f2ede4]/92 sm:mt-6 sm:mb-8 sm:max-w-[48ch] sm:text-[18px] lg:text-[20px] lg:leading-[1.5]"
        />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Magnet padding={55} magnetStrength={4} maxOffset={8}>
            <a
              href={ctaHref}
              className="group relative inline-flex min-h-[52px] items-center justify-center gap-3 overflow-hidden rounded-full bg-[#d6e69c] px-7 py-3 text-[15px] font-semibold text-[#0b1511] no-underline shadow-[0_12px_32px_-8px_rgba(214,230,156,0.45)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#e8f3bd] hover:shadow-[0_16px_40px_-8px_rgba(232,243,189,0.5)] active:scale-[0.97]"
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
              className="rp-link-u inline-flex min-h-[48px] items-center px-1 text-[15px] font-semibold text-[#f6f2ea] hover:text-[#e8f3bd]"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>

      {/* Bottom architectural edge bar */}
      <div className="rp-wrap relative z-10 mt-8 flex items-center justify-between gap-4 pt-2">
        <a
          href="#overview"
          aria-label={exploreLabel}
          className="group inline-flex min-h-[46px] min-w-[46px] items-center gap-3 text-[10.5px] font-semibold tracking-[0.16em] text-[#f2ede4] uppercase no-underline"
        >
          <span className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#f2ede4]/45 transition-[background-color,transform] duration-200 group-hover:translate-y-0.5 group-hover:bg-[#f2ede4]/12">
            <ArrowDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{exploreLabel}</span>
        </a>

        <div className="inline-flex items-center gap-2.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#f2ede4]/90 uppercase tabular-nums">
          <span className="hidden font-mono text-[10.5px] tracking-[0.08em] text-[#e8f3bd] sm:inline">
            {coords}
          </span>
          <span aria-hidden="true" className="hidden opacity-50 sm:inline">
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
