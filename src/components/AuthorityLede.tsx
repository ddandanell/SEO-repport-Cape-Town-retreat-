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
 * Editorial authority statement with static, tabular factual pillars.
 * Zero animated counter gimmicks — paints immediately for LCP and clarity.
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
          { value: "6–25", label: "Tamu per retreat vila pribadi" },
          { value: "7", label: "Area utama Bali yang kami layani" },
          { value: "1", label: "PM khusus & laporan tiap tahap" },
          { value: "100%", label: "White-label di bawah nama Anda" },
        ]
      : [
          { value: "6–25", label: "Guests per private-villa retreat" },
          { value: "7", label: "Primary Bali areas covered" },
          { value: "1", label: "Dedicated PM & written reporting" },
          { value: "100%", label: "White-label under your brand" },
        ];

  return (
    <section
      className={cn(
        "border-b border-[#11241d]/12 bg-[#f6f2ea] py-[var(--section-py)] text-[#11241d]"
      )}
    >
      <div className="rp-wrap">
        <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.9fr] lg:gap-20">
          <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-4">
            <BrandMark
              svgMarkup={markSvg}
              className="h-[42px] w-[48px] text-[#11241d] lg:h-[56px] lg:w-[64px]"
            />
            <SectionEyebrow className="mb-0">{eyebrow}</SectionEyebrow>
          </div>
          <div className="rp-prose max-w-[62ch] space-y-5">
            {paragraphsHtml.map((html, idx) => (
              <InlineHtml
                key={idx}
                as="p"
                html={html}
                className={
                  idx === 0
                    ? "font-serif text-[clamp(24px,2.4vw,38px)] leading-[1.24] font-[360] tracking-[-0.022em] text-[#11241d]"
                    : "text-[16.5px] leading-[1.66] text-[#2c3f37]"
                }
              />
            ))}
          </div>
        </div>

        {pageIndex === 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[#11241d]/14 pt-8 lg:mt-16 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#11241d]/14 lg:pt-10">
            {stats.map((s, idx) => (
              <div
                key={s.label}
                className={cn(
                  "flex flex-col gap-1.5",
                  idx > 0 && "lg:pl-8",
                  idx < stats.length - 1 && "lg:pr-8"
                )}
              >
                <dt className="font-serif text-[clamp(34px,3.8vw,54px)] leading-none font-[340] tracking-[-0.04em] text-[#11241d] tabular-nums">
                  {s.value}
                </dt>
                <dd className="text-[13.5px] leading-[1.45] text-[#42554c] sm:text-[14px]">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
