import { Check, Plus } from "lucide-react";
import { InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";
import type { CompareTable, SampleDay } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function CompareSection({
  eyebrow,
  data,
  noteHtml,
}: {
  eyebrow: string;
  data: CompareTable;
  noteHtml: string;
}) {
  return (
    <section id="compare" className="bg-[#ebe5d9] py-[var(--section-py)] text-[#11241d]">
      <div className="rp-wrap">
        <SectionEyebrow ruled>{eyebrow}</SectionEyebrow>
        <h2 className="mb-10 max-w-[22ch] text-[#11241d] lg:mb-12">{data.title}</h2>

        <div
          role="table"
          aria-label={data.title}
          className="border-t border-[#11241d]/18"
        >
          {/* Desktop header row */}
          <div
            role="row"
            className="hidden items-end gap-6 border-b border-[#11241d]/16 py-4 text-[11px] font-semibold tracking-[0.12em] uppercase md:grid md:grid-cols-[0.75fr_1.15fr_1fr_1fr]"
          >
            {data.headers.map((h, n) => (
              <div
                key={n}
                role="columnheader"
                className={cn(
                  n === 1 && "bg-[#11241d] px-4 py-3 text-[#d6e69c]"
                )}
              >
                {n === 0 ? <span className="sr-only">Factor</span> : h}
              </div>
            ))}
          </div>

          {data.rows.map((row, rIdx) => (
            <div
              key={rIdx}
              role="row"
              className="grid grid-cols-1 gap-3 border-b border-[#11241d]/14 py-5 md:grid-cols-[0.75fr_1.15fr_1fr_1fr] md:gap-6 md:py-0"
            >
              {row.map((cell, n) =>
                n === 0 ? (
                  <div
                    key={n}
                    role="rowheader"
                    className="font-serif text-[21px] leading-tight text-[#11241d] md:py-4 md:pr-2 md:font-sans md:text-[15px] md:font-semibold"
                  >
                    {cell}
                  </div>
                ) : (
                  <div
                    key={n}
                    role="cell"
                    className={cn(
                      "text-[15px] leading-[1.58]",
                      n === 1
                        ? "border-l-2 border-[#11241d] bg-[#11241d]/[0.05] px-3.5 py-2.5 font-medium text-[#11241d] md:border-l-0 md:bg-[#11241d]/[0.06] md:px-4 md:py-4"
                        : "text-[#2c3f37] md:py-4"
                    )}
                  >
                    <span className="mb-1 block text-[10.5px] font-semibold tracking-[0.12em] text-[#42554c] uppercase md:hidden">
                      {data.headers[n]}
                    </span>
                    <div className="flex items-start gap-2">
                      {n === 1 && (
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#1c5942]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                      <span>{cell}</span>
                    </div>
                  </div>
                )
              )}
            </div>
          ))}
        </div>

        <InlineHtml
          as="p"
          html={noteHtml}
          className="rp-prose mt-7 max-w-[60ch] text-[15.5px] text-[#2c3f37]"
        />
      </div>
    </section>
  );
}

export function SampleDaySection({ data }: { data: SampleDay }) {
  return (
    <section
      id="sample-day"
      className="rp-grain rp-dark-surface border-t border-[#f2ede4]/14 bg-[#0b1511] py-[clamp(44px,5.5vw,76px)] text-[#f2ede4]"
    >
      <div className="rp-wrap">
        <SectionEyebrow dark ruled className="mb-6">
          {data.label}
        </SectionEyebrow>

        <ol
          tabIndex={0}
          aria-label={data.label}
          className="no-scrollbar flex snap-x snap-mandatory gap-0 overflow-x-auto border-y border-[#f2ede4]/16 focus-visible:outline-2 focus-visible:outline-[#e8f3bd] lg:grid lg:grid-cols-4 xl:grid-cols-8"
        >
          {data.items.map((item, idx) => (
            <li
              key={item.time + item.title}
              className={cn(
                "flex min-w-[64%] shrink-0 snap-start flex-col justify-between py-5 pr-5 lg:min-w-0",
                idx > 0 && "border-l border-[#f2ede4]/14 pl-5"
              )}
            >
              <span className="mb-2.5 block font-mono text-[12px] font-semibold tracking-[0.04em] text-[#d6e69c] tabular-nums">
                {item.time}
              </span>
              <strong className="font-serif text-[18px] leading-[1.22] font-normal text-[#f6f2ea]">
                {item.title}
              </strong>
            </li>
          ))}
        </ol>

        <a
          href={data.href}
          className="rp-link-u mt-6 inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#d6e69c] hover:text-[#e8f3bd]"
        >
          {data.link}
        </a>
      </div>
    </section>
  );
}

export function FaqSection({
  eyebrow,
  titleHtml,
  items,
}: {
  eyebrow: string;
  titleHtml: string;
  items: { qHtml: string; aHtml: string }[];
}) {
  return (
    <section
      id="questions"
      className="rp-faq bg-[#ebe5d9] py-[var(--section-py)] text-[#11241d]"
    >
      <div className="rp-wrap grid items-start gap-9 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+32px)]">
          <SectionEyebrow ruled>{eyebrow}</SectionEyebrow>
          <h2
            className="max-w-[18ch] text-[#11241d] [&_em]:italic"
            dangerouslySetInnerHTML={{ __html: titleHtml }}
          />
        </div>

        <div className="divide-y divide-[#11241d]/14 border-y border-[#11241d]/14">
          {items.map((f, idx) => (
            <details key={idx} className="group">
              <summary className="flex min-h-[60px] items-center justify-between gap-5 py-5 text-[17px] leading-[1.38] font-medium text-[#11241d] transition-[color,transform] duration-200 hover:text-[#1d4637] active:scale-[0.995]">
                <InlineHtml html={f.qHtml} />
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#11241d]/20 text-[#11241d] transition-colors group-hover:bg-[#11241d] group-hover:text-[#d6e69c]"
                >
                  <Plus
                    className="rp-faq-plus h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    strokeWidth={1.75}
                  />
                </span>
              </summary>
              <div className="rp-faq-body pb-6 pr-2">
                <InlineHtml
                  as="p"
                  html={f.aHtml}
                  className="rp-prose max-w-[60ch] text-[15.5px] leading-[1.66] text-[#2c3f37]"
                />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
