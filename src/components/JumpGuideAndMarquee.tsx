import Link from "next/link";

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

/**
 * Quiet editorial navigation bar with breadcrumb (on subpages) and
 * scannable in-page jump links. Zero scrolling marquee noise.
 */
export function JumpGuideAndMarquee({
  pageIndex,
  homeHref,
  homeLabel,
  pageName,
  crumbAria,
  onThisPageAria,
  jumps,
}: JumpGuideAndMarqueeProps) {
  return (
    <div id="overview" className="border-b border-[#11241d]/12 bg-[#f6f2ea]">
      <div className="rp-wrap flex flex-col gap-1.5 py-2 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-0">
        {pageIndex === 0 ? (
          <p className="pt-1 text-[10.5px] font-semibold tracking-[0.16em] text-[#42554c] uppercase lg:pt-0">
            Retreat Partners · Bali
          </p>
        ) : (
          <nav
            aria-label={crumbAria}
            className="pt-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase lg:pt-0"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href={homeHref}
                  className="inline-flex min-h-[44px] items-center text-[#11241d] no-underline hover:underline"
                >
                  {homeLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#11241d]/35">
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
          className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 lg:gap-6 lg:pb-0 xl:gap-8"
        >
          {jumps.map((j) => (
            <a
              key={j.href}
              href={j.href}
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[13.5px] font-medium text-[#11241d] no-underline transition-colors duration-150 hover:bg-[#11241d]/[0.06] lg:rounded-none lg:px-0 lg:py-3.5 lg:text-[13.5px] lg:hover:bg-transparent lg:hover:underline lg:hover:underline-offset-4"
            >
              {j.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
