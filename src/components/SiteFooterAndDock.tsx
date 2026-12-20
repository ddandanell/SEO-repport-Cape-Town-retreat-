import Link from "next/link";
import { ArrowUp, Phone } from "lucide-react";
import { BrandMark, InlineHtml, WhatsAppIcon } from "@/components/BrandPrimitives";

export function SiteFooter({
  markSvg,
  homeHref,
  footerLine,
  footerNavAria,
  names,
  routes,
  pageIndex,
  officeLabel,
  deskAddress,
  phone,
  telHref,
  waHref,
  waChatLabel,
  email,
  mailHref,
  privacyLabel,
  privacyTextHtml,
  topLabel,
}: {
  markSvg: string;
  homeHref: string;
  footerLine: string;
  footerNavAria: string;
  names: string[];
  routes: string[];
  pageIndex: number;
  officeLabel: string;
  deskAddress: string;
  phone: string;
  telHref: string;
  waHref: string;
  waChatLabel: string;
  email: string;
  mailHref: string;
  privacyLabel: string;
  privacyTextHtml: string;
  topLabel: string;
}) {
  return (
    <footer className="rp-dark-surface border-t border-[#f2ede4]/10 bg-[#08100d] text-[#f2ede4]">
      <div className="rp-wrap pt-14 pb-[calc(112px+env(safe-area-inset-bottom,0px))] lg:pt-20">
        <div className="grid gap-10 md:grid-cols-[1.35fr_0.9fr_1fr] md:gap-8">
          <div>
            <Link
              href={homeHref}
              className="inline-flex min-h-[44px] items-center gap-2.5 font-serif text-[26px] tracking-[-0.04em] text-[#f6f2ea] no-underline"
            >
              <BrandMark svgMarkup={markSvg} className="h-[34px] w-[38px] text-[#d6e69c]" />
              <span>Retreat Partners</span>
            </Link>
            <p className="mt-4 max-w-[30ch] text-[15px] text-[#cfc7ba]">{footerLine}</p>
          </div>

          <nav aria-label={footerNavAria} className="flex flex-col">
            {names.map((n, k) => (
              <Link
                key={routes[k]}
                href={routes[k]}
                aria-current={k === pageIndex ? "page" : undefined}
                className="inline-flex min-h-[44px] min-w-[44px] w-fit items-center text-[15px] text-[#f2ede4] no-underline transition-colors hover:text-[#d6e69c] aria-[current=page]:text-[#d6e69c] aria-[current=page]:underline aria-[current=page]:underline-offset-4"
              >
                {n}
              </Link>
            ))}
          </nav>

          <div className="text-[15px]">
            <span className="rp-label mb-3 text-[#d6e69c]">{officeLabel}</span>
            <address className="mb-3 max-w-[30ch] not-italic leading-[1.55] text-[#cfc7ba]">
              {deskAddress}
            </address>
            <div className="flex flex-col">
              <a
                href={telHref}
                className="inline-flex min-h-[44px] w-fit items-center text-[#f2ede4] no-underline hover:text-[#d6e69c] hover:underline"
              >
                {phone}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-fit items-center gap-2 text-[#d6e69c] no-underline hover:text-[#e8f3bd] hover:underline"
              >
                <span>{waChatLabel}</span>
              </a>
              <a
                href={mailHref}
                className="inline-flex min-h-[44px] w-fit items-center text-[#f2ede4] no-underline hover:text-[#d6e69c] hover:underline"
              >
                {email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#f2ede4]/14 pt-6 text-[13px] text-[#cfc7ba] md:flex-row md:items-start">
          <span className="inline-flex min-h-[44px] items-center">© Retreat Partners</span>

          <details className="group max-w-xl">
            <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-2 font-medium text-[#f2ede4] hover:text-[#d6e69c] [&::-webkit-details-marker]:hidden">
              <span>{privacyLabel}</span>
              <span aria-hidden="true" className="text-base leading-none">
                +
              </span>
            </summary>
            <InlineHtml
              as="p"
              html={privacyTextHtml}
              className="rp-prose rp-prose-dark pt-2 pb-3 text-[13.5px] leading-[1.6] text-[#cfc7ba]"
            />
          </details>

          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[#f2ede4] no-underline hover:text-[#d6e69c]"
          >
            <span>{topLabel}</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/**
 * Sticky Quick-Reach Bottom Dock (Mobile full-width thumb-zone, Desktop pill)
 */
export function QuickReachDock({
  pageIndex,
  reachAria,
  waHref,
  waAria,
  waUs,
  telHref,
  callAria,
  phone,
  callShort,
}: {
  pageIndex: number;
  reachAria: string;
  waHref: string;
  waAria: string;
  waUs: string;
  telHref: string;
  callAria: string;
  phone: string;
  callShort: string;
}) {
  return (
    <aside
      aria-label={reachAria}
      className={
        pageIndex === 6
          ? "reach fixed bottom-[max(16px,env(safe-area-inset-bottom,0px))] left-[max(16px,env(safe-area-inset-left,0px))] z-35 hidden items-center gap-1 rounded-full border border-[#f2ede4]/20 bg-[#0b1511]/94 p-1.5 text-[#f2ede4] shadow-[0_12px_32px_rgba(5,27,22,0.34)] backdrop-blur-md md:flex"
          : "reach fixed inset-x-0 bottom-0 z-35 grid grid-cols-2 gap-2.5 border-t border-[#f2ede4]/16 bg-[#0b1511]/96 px-4 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom,0px))] text-[#f2ede4] shadow-[0_-8px_28px_rgba(5,27,22,0.3)] backdrop-blur-md transition-[opacity,transform] duration-250 [body:not(.has-scrolled)_&]:pointer-events-none [body:not(.has-scrolled)_&]:translate-y-[120%] [body:not(.has-scrolled)_&]:opacity-0 [.menu-open_&]:pointer-events-none [.menu-open_&]:translate-y-full [.menu-open_&]:opacity-0 md:inset-x-auto md:right-[max(16px,env(safe-area-inset-right,0px))] md:bottom-[max(16px,env(safe-area-inset-bottom,0px))] md:flex md:items-center md:gap-1 md:rounded-full md:border md:border-[#f2ede4]/22 md:p-1.5 md:shadow-[0_12px_32px_rgba(5,27,22,0.34)]"
      }
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={waAria}
        className="inline-flex min-h-[46px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-[#1f8f4e] px-4 text-[14px] font-semibold whitespace-nowrap text-white no-underline transition-colors hover:bg-[#187a41] md:min-h-[44px]"
      >
        <WhatsAppIcon className="h-[18px] w-[18px]" />
        <span>{waUs}</span>
      </a>
      <a
        href={telHref}
        aria-label={callAria}
        className="inline-flex min-h-[46px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#f2ede4]/20 bg-[#162c23] px-4 text-[14px] font-semibold whitespace-nowrap text-[#f6f2ea] no-underline transition-colors hover:bg-[#224839] md:min-h-[44px] md:border-0 md:bg-transparent"
      >
        <Phone className="h-[17px] w-[17px]" strokeWidth={1.7} aria-hidden="true" />
        <span className="hidden lg:inline">{phone}</span>
        <span className="lg:hidden">{callShort}</span>
      </a>
    </aside>
  );
}
