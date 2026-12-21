import { ArrowRight } from "lucide-react";
import { BrandMark, InlineHtml } from "@/components/BrandPrimitives";

/**
 * Calm architectural closing call to action on Volcanic Obsidian.
 * Zero aurora blobs, magnet chasing, or shimmer sweeps.
 */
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
    <section className="rp-grain rp-dark-surface border-t border-[#f2ede4]/12 bg-[#0b1511] py-[clamp(72px,9vw,140px)] text-[#f2ede4]">
      <div className="rp-wrap flex flex-col items-start gap-5">
        <div className="flex items-center gap-4">
          <BrandMark svgMarkup={markSvg} className="h-[44px] w-[50px] text-[#d6e69c]" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#d6e69c] uppercase tabular-nums">
            {coords} &nbsp;·&nbsp; {place}
          </span>
        </div>

        <h2 className="max-w-[17ch] font-serif text-[clamp(36px,5.2vw,76px)] leading-[0.98] font-[360] tracking-[-0.04em] text-[#f6f2ea]">
          {title}
        </h2>

        <InlineHtml
          as="p"
          html={textHtml}
          className="rp-prose rp-prose-dark max-w-[54ch] text-[16.5px] leading-[1.64] text-[#cfc7ba] sm:text-[18px]"
        />

        <div className="pt-3">
          <a
            href={ctaHref}
            className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#d6e69c] px-8 py-3 text-[15px] font-semibold text-[#0b1511] no-underline transition-[background-color,transform] duration-200 hover:bg-[#e8f3bd] active:scale-[0.98]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
