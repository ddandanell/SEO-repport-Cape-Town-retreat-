"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandMark, WhatsAppIcon } from "@/components/BrandPrimitives";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  pageIndex: number;
  lang: "en" | "id";
  homeHref: string;
  ctaHref: string;
  enHref: string;
  idHref: string;
  waHref: string;
  telHref: string;
  phone: string;
  markSvg: string;
  names: string[];
  routes: string[];
  ui: {
    skip: string;
    menu: string;
    open: string;
    close: string;
    touch: string;
    lang: string;
    waUs: string;
    call: string;
    office: string;
    place: string;
  };
}

export function SiteHeader({
  pageIndex,
  lang,
  homeHref,
  ctaHref,
  enHref,
  idHref,
  waHref,
  telHref,
  phone,
  markSvg,
  names,
  routes,
  ui,
}: SiteHeaderProps) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const y = window.scrollY;
      const hero = document.querySelector(".rp-hero") as HTMLElement | null;
      const heroH = hero?.offsetHeight || window.innerHeight;
      document.body.classList.toggle("has-scrolled", y > Math.max(120, heroH * 0.62));
      const threshold = hero ? Math.max(36, heroH - 92) : 64;
      setStuck(y > threshold);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const desktopNavIndices = [1, 2, 3, 4, 5];

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-[-120px] z-[80] inline-flex min-h-[44px] items-center rounded-lg bg-[#f6f2ea] px-4 py-2 text-sm font-semibold text-[#11241d] shadow-md focus:top-3"
      >
        {ui.skip}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 w-full border-b pt-[env(safe-area-inset-top,0px)] transition-[background-color,color,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
          stuck
            ? "border-[#11241d]/14 bg-[#f6f2ea]/95 text-[#11241d] shadow-[0_8px_28px_rgba(5,27,22,0.08)] backdrop-blur-md"
            : "border-[#f2ede4]/16 bg-[#0b1511]/86 text-[#f6f2ea] backdrop-blur-md"
        )}
      >
        <div
          className={cn(
            "rp-wrap flex items-center justify-between gap-2 sm:gap-3 transition-[padding] duration-250",
            stuck ? "py-2.5" : "py-3 lg:py-3.5"
          )}
        >
          {/* Brand Logo (44px+ hit area) */}
          <Link
            href={homeHref}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap font-serif text-[20px] tracking-[-0.04em] no-underline sm:gap-2.5 sm:text-[24px] lg:text-[28px]"
          >
            <BrandMark
              svgMarkup={markSvg}
              className="h-[28px] w-[32px] sm:h-[32px] sm:w-[37px] lg:h-[35px] lg:w-[40px]"
            />
            <span>Retreat Partners</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={ui.menu}
            className="hidden items-center gap-5 text-[14px] font-medium xl:gap-7 lg:flex"
          >
            {desktopNavIndices.map((k) => (
              <Link
                key={routes[k]}
                href={routes[k]}
                aria-current={k === pageIndex ? "page" : undefined}
                className="rp-nav-link"
              >
                {names[k]}
              </Link>
            ))}
          </nav>

          {/* Right controls: Language switcher + CTA + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-4">
            <nav
              data-lang-switcher="true"
              aria-label={ui.lang}
              className="flex items-center text-[12px] font-semibold tracking-[0.1em]"
            >
              <a
                href={enHref}
                hrefLang="en"
                lang="en"
                aria-current={lang === "en" ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-opacity",
                  lang === "en"
                    ? "underline decoration-[1.5px] underline-offset-[5px] opacity-100"
                    : "opacity-75 hover:opacity-100"
                )}
              >
                EN
              </a>
              <span aria-hidden="true" className="opacity-40 select-none">
                |
              </span>
              <a
                href={idHref}
                hrefLang="id"
                lang="id"
                aria-current={lang === "id" ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-opacity",
                  lang === "id"
                    ? "underline decoration-[1.5px] underline-offset-[5px] opacity-100"
                    : "opacity-75 hover:opacity-100"
                )}
              >
                ID
              </a>
            </nav>

            <a
              href={ctaHref}
              className={cn(
                "hidden min-h-[44px] items-center gap-2.5 rounded-full px-5 text-[14px] font-semibold whitespace-nowrap no-underline transition-[background-color,color,transform,box-shadow] duration-200 active:scale-[0.97] md:inline-flex",
                stuck
                  ? "bg-[#11241d] text-[#f6f2ea] hover:bg-[#1e3d31]"
                  : "bg-[#d6e69c] text-[#0b1511] hover:bg-[#e8f3bd] shadow-[0_6px_20px_rgba(214,230,156,0.2)]"
              )}
            >
              <span>{ui.touch}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>

            {/* Mobile Sheet Menu (app-grade drawer with thumb-zone CTAs) */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label={open ? ui.close : ui.open}
                  aria-expanded={open}
                  className={cn(
                    "inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border transition-[background-color,transform,border-color] duration-200 active:scale-[0.96] lg:hidden",
                    stuck
                      ? "border-[#11241d]/18 bg-[#11241d]/5 text-[#11241d] hover:bg-[#11241d]/10"
                      : "border-[#f2ede4]/24 bg-[#f2ede4]/8 text-[#f6f2ea] hover:bg-[#f2ede4]/16"
                  )}
                >
                  {open ? (
                    <X className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  )}
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                overlayClassName="rp-nav-overlay"
                className="rp-nav-sheet rp-dark-surface flex h-[100dvh] w-[min(84vw,332px)] flex-col justify-between border-l border-[#f2ede4]/12 bg-[#0b1511] p-0 text-[#f6f2ea] shadow-none [&>button]:hidden"
              >
                <SheetTitle className="sr-only">{ui.menu}</SheetTitle>
                <SheetDescription className="sr-only">
                  {ui.office} · {ui.place}
                </SheetDescription>

                {/* Sheet Top Bar */}
                <div className="flex items-center justify-between border-b border-[#f2ede4]/10 px-4 pb-3 pt-[max(12px,env(safe-area-inset-top,0px))]">
                  <Link
                    href={homeHref}
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[44px] items-center gap-2 font-serif text-[18px] tracking-[-0.035em] text-[#f6f2ea] no-underline"
                  >
                    <BrandMark svgMarkup={markSvg} className="h-[24px] w-[28px] text-[#d6e69c]" />
                    <span>Retreat Partners</span>
                  </Link>
                  <SheetClose asChild>
                    <button
                      type="button"
                      aria-label={ui.close}
                      className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#f2ede4]/18 bg-[#f2ede4]/8 text-[#f6f2ea] transition-[background-color,transform] duration-200 active:scale-[0.96]"
                    >
                      <X className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                    </button>
                  </SheetClose>
                </div>

                {/* Sheet Scrollable Links */}
                <nav
                  aria-label={ui.menu}
                  className="flex flex-1 flex-col overflow-y-auto px-4 py-2"
                >
                  {names.map((name, k) => (
                    <Link
                      key={routes[k]}
                      href={routes[k]}
                      onClick={() => setOpen(false)}
                      aria-current={k === pageIndex ? "page" : undefined}
                      style={{ ["--nav-i" as string]: k }}
                      className={cn(
                        "rp-nav-item flex min-h-[48px] items-center justify-between rounded-lg border-b border-[#f2ede4]/10 px-1 py-2 no-underline",
                        k === pageIndex
                          ? "text-[#d6e69c]"
                          : "text-[#f2ede4] hover:text-[#e8f3bd]"
                      )}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#d6e69c]/70">
                          0{k + 1}
                        </span>
                        <span className="font-serif text-[19px] leading-tight tracking-[-0.02em]">
                          {name}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-50" strokeWidth={1.6} aria-hidden="true" />
                    </Link>
                  ))}

                  <div
                    className="rp-nav-item mt-4 flex items-center gap-2"
                    style={{ ["--nav-i" as string]: names.length }}
                  >
                    <a
                      href={enHref}
                      hrefLang="en"
                      lang="en"
                      className={cn(
                        "inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border text-[11px] font-semibold tracking-[0.14em] no-underline transition-[background-color,transform] duration-200 active:scale-[0.97]",
                        lang === "en"
                          ? "border-[#d6e69c] bg-[#d6e69c] text-[#0b1511]"
                          : "border-[#f2ede4]/20 text-[#f2ede4]"
                      )}
                    >
                      ENGLISH
                    </a>
                    <a
                      href={idHref}
                      hrefLang="id"
                      lang="id"
                      className={cn(
                        "inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border text-[11px] font-semibold tracking-[0.14em] no-underline transition-[background-color,transform] duration-200 active:scale-[0.97]",
                        lang === "id"
                          ? "border-[#d6e69c] bg-[#d6e69c] text-[#0b1511]"
                          : "border-[#f2ede4]/20 text-[#f2ede4]"
                      )}
                    >
                      BAHASA
                    </a>
                  </div>
                </nav>

                {/* Sheet Bottom Thumb-Zone Actions */}
                <div className="border-t border-[#f2ede4]/10 bg-[#0f1f19] px-4 pt-3 pb-[max(14px,env(safe-area-inset-bottom,0px))]">
                  <p className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-[#cfc7ba] uppercase">
                    {ui.place} · {phone}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1f8f4e] px-3 text-[13px] font-semibold text-white no-underline transition-[background-color,transform] duration-200 hover:bg-[#187a41] active:scale-[0.97]"
                    >
                      <WhatsAppIcon />
                      <span>{ui.waUs}</span>
                    </a>
                    <a
                      href={telHref}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#f2ede4]/24 bg-[#162c23] px-3 text-[13px] font-semibold text-[#f6f2ea] no-underline transition-[background-color,transform] duration-200 hover:bg-[#1e3d31] active:scale-[0.97]"
                    >
                      <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                      <span>{ui.call}</span>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
