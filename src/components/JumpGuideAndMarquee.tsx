import Link from "next/link";
import { Marquee } from "@/components/ui/marquee";
import { MapPin, Sparkles } from "lucide-react";

interface JumpGuideAndMarqueeProps {
  pageIndex: number;
  lang: "en" | "id";
  homeHref: string;
  homeLabel: string;
  pageName: string;
  crumbAria: string;
  onThisPageAria: string;
  jumps: { href: string; label: string }[];
}

const MARQUEE_EN = [
  "Canggu",
  "Pererenan",
  "Seminyak",
  "Ubud",
  "Uluwatu",
  "Sanur",
  "Nusa Dua",
  "White-label Bali Ops",
  "PersonalFitness.id",
  "myCHEF",
];

const MARQUEE_ID = [
  "Canggu",
  "Pererenan",
  "Seminyak",
  "Ubud",
  "Uluwatu",
  "Sanur",
  "Nusa Dua",
  "Operasional Bali White-label",
  "PersonalFitness.id",
  "myCHEF",
];

/**
 * Sticky-clean Jump Guide (44px+ touch pills on mobile) +
 * Recipe #6: Magic UI Marquee ribbon on Homepage showing factual Bali regions & partners.
 */
export function JumpGuideAndMarquee({
  pageIndex,
  lang,
  homeHref,
  homeLabel,
  pageName,
  crumbAria,
  onThisPageAria,
  jumps,
}: JumpGuideAndMarqueeProps) {
  const items = lang === "id" ? MARQUEE_ID : MARQUEE_EN;

  return (
    <div id="overview" className="border-y border-[#11241d]/14 bg-[#f6f2ea]">
      <div className="rp-wrap flex flex-col gap-2 py-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-0">
        {pageIndex === 0 ? (
          <p className="pt-1 text-[10.5px] font-semibold tracking-[0.14em] text-[#224e3e] uppercase lg:pt-0">
            Retreat Partners
          </p>
        ) : (
          <nav aria-label={crumbAria} className="pt-1 text-[10.5px] font-semibold tracking-[0.12em] uppercase lg:pt-0">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href={homeHref}
                  className="inline-flex min-h-[44px] items-center text-[#11241d] no-underline hover:underline"
                >
                  {homeLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#11241d]/40">
                /
              </li>
              <li aria-current="page" className="text-[#42554c]">
                {pageName}
              </li>
            </ol>
          </nav>
        )}

        <nav
          aria-label={onThisPageAria}
          className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 lg:gap-6 lg:pb-0 xl:gap-9"
        >
          {jumps.map((j) => (
            <a
              key={j.href}
              href={j.href}
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#11241d]/[0.06] px-4 text-[13.5px] font-medium text-[#11241d] no-underline transition-[background-color,transform,color] duration-200 hover:bg-[#11241d]/[0.12] active:scale-[0.97] lg:rounded-none lg:bg-transparent lg:px-1 lg:py-4 lg:text-[14px] lg:hover:bg-transparent lg:hover:underline lg:hover:underline-offset-4"
            >
              {j.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Magic UI Marquee (Homepage only — strictly factual coverage & partners) */}
      {pageIndex === 0 && (
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-[#11241d]/10 bg-[#ebe5d9]/65 py-3"
        >
          <Marquee pauseOnHover className="[--duration:40s] [--gap:2.2rem] p-0 motion-reduce:hidden">
            {items.map((label, idx) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#11241d]/82 uppercase"
              >
                {idx >= 7 ? (
                  <Sparkles className="h-3.5 w-3.5 text-[#224e3e]" strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <MapPin className="h-3.5 w-3.5 text-[#224e3e]" strokeWidth={1.6} aria-hidden="true" />
                )}
                <span>{label}</span>
              </span>
            ))}
          </Marquee>
          {/* Static fallback visible only under prefers-reduced-motion */}
          <div className="rp-wrap hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold tracking-[0.14em] text-[#11241d]/80 uppercase motion-reduce:flex">
            {items.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
