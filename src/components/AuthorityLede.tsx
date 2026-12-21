import { SafeNumberTicker } from "@/components/SafeNumberTicker";
import { BrandMark, InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";
import { cn } from "@/lib/utils";

interface AuthorityLedeProps {
  pageIndex: number;
  lang: "en" | "id";
  eyebrow: string;
  markSvg: string;
  paragraphsHtml: string[];
}

/**
 * Editorial authority lede + Recipe #12 (Magic UI NumberTicker semantics, SSR-safe):
 * All stats are strictly factual values directly grounded in site copy (6-25 guests,
 * 7 Bali regions, 1 project manager per retreat, 100% private villa).
 */
export function AuthorityLede({
  pageIndex,
  lang,
  eyebrow,
  markSvg,
  paragraphsHtml,
}: AuthorityLedeProps) {
  const stats =
    lang === "id"
      ? [
          { value: 25, prefix: "6–", suffix: "", label: "Tamu per retreat vila pribadi" },
          { value: 7, prefix: "", suffix: "", label: "Area utama Bali yang kami layani" },
          { value: 1, prefix: "", suffix: "", label: "PM khusus & laporan tiap tahap" },
          { value: 100, prefix: "", suffix: "%", label: "White-label di bawah nama Anda" },
        ]
      : [
          { value: 25, prefix: "6–", suffix: "", label: "Guests per private-villa retreat" },
          { value: 7, prefix: "", suffix: "", label: "Primary Bali areas covered" },
          { value: 1, prefix: "", suffix: "", label: "Dedicated PM & written reporting" },
          { value: 100, prefix: "", suffix: "%", label: "White-label under your brand" },
        ];

  return (
    <section
      className={cn(
        "border-b border-[#11241d]/10 py-[var(--section-py)]",
        pageIndex === 0 ? "bg-[#ebe5d9]" : "bg-[#f6f2ea]"
      )}
    >
      <div className="rp-wrap">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.9fr] lg:gap-20">
          <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-4">
            <BrandMark svgMarkup={markSvg} className="h-[44px] w-[50px] text-[#11241d] lg:h-[62px] lg:w-[70px]" />
            <SectionEyebrow className="mb-0">{eyebrow}</SectionEyebrow>
          </div>
          <div className="rp-prose max-w-[62ch] space-y-4">
            {paragraphsHtml.map((html, idx) => (
              <InlineHtml
                key={idx}
                as="p"
                html={html}
                className={
                  idx === 0
                    ? "font-serif text-[clamp(23px,2.4vw,38px)] leading-[1.24] font-[380] tracking-[-0.02em] text-[#11241d]"
                    : "text-[16.5px] leading-[1.64] text-[#2c3f37]"
                }
              />
            ))}
          </div>
        </div>

        {pageIndex === 0 && (
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#11241d]/14 pt-8 lg:mt-16 lg:grid-cols-4 lg:gap-8 lg:pt-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5">
                <div className="font-serif text-[clamp(34px,4vw,58px)] leading-none font-[340] tracking-[-0.04em] text-[#11241d] tabular-nums">
                  {s.prefix}
                  <SafeNumberTicker value={s.value} startValue={0} />
                  {s.suffix}
                </div>
                <p className="text-[13.5px] leading-[1.45] font-medium text-[#42554c] sm:text-[14px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
