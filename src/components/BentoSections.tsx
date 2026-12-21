import { InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";

/**
 * Architectural hairline-ruled editorial grids replacing icon-box bento cards.
 * Communicates budget scope and Bali geography through typography, alignment,
 * and calm negative space.
 */
export function ScopeBentoSection({
  eyebrow,
  title,
  intro,
  itemsHtml,
  outro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  itemsHtml: string[];
  outro: string;
}) {
  return (
    <section id="scope" className="bg-[#ebe5d9] py-[var(--section-py)] text-[#11241d]">
      <div className="rp-wrap">
        <div className="mb-12 grid items-end gap-6 lg:mb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionEyebrow ruled>{eyebrow}</SectionEyebrow>
            <h2 className="max-w-[20ch] text-[#11241d]">{title}</h2>
          </div>
          <p className="max-w-[52ch] text-[16.5px] leading-[1.64] text-[#2c3f37]">{intro}</p>
        </div>

        <ol className="grid gap-x-12 gap-y-8 border-t border-[#11241d]/18 md:grid-cols-2 lg:gap-x-16">
          {itemsHtml.map((html, idx) => (
            <li
              key={idx}
              className="grid grid-cols-[44px_1fr] items-baseline gap-4 border-b border-[#11241d]/14 py-7"
            >
              <span
                aria-hidden="true"
                className="font-serif text-[26px] leading-none font-[340] text-[#224e3e] italic tabular-nums"
              >
                0{idx + 1}
              </span>
              <InlineHtml
                as="p"
                html={html}
                className="rp-prose text-[15.5px] leading-[1.66] text-[#1f332b] sm:text-[16px]"
              />
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-[64ch] text-[15.5px] font-medium leading-[1.62] text-[#11241d]">
          {outro}
        </p>
      </div>
    </section>
  );
}

export function LocationsBentoSection({
  eyebrow,
  title,
  leadHtml,
  regionsHtml,
  outroHtml,
}: {
  eyebrow: string;
  title: string;
  leadHtml: string;
  regionsHtml: string[];
  outroHtml: string;
}) {
  const tags = [
    "8.82° S · Cliffside",
    "8.65° S · Coastal",
    "8.51° S · Foothills",
    "8.74° S · Broad Estates",
  ];

  return (
    <section id="locations" className="bg-[#f6f2ea] py-[var(--section-py)] text-[#11241d]">
      <div className="rp-wrap">
        <div className="mb-12 grid items-end gap-6 lg:mb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionEyebrow ruled>{eyebrow}</SectionEyebrow>
            <h2 className="max-w-[18ch] text-[#11241d]">{title}</h2>
          </div>
          <InlineHtml
            as="p"
            html={leadHtml}
            className="rp-prose max-w-[52ch] text-[16px] leading-[1.64] text-[#2c3f37]"
          />
        </div>

        <ol className="grid gap-x-12 gap-y-8 border-t border-[#11241d]/18 md:grid-cols-2 lg:gap-x-16">
          {regionsHtml.map((html, idx) => (
            <li
              key={idx}
              className="flex flex-col gap-3.5 border-b border-[#11241d]/14 py-7"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#224e3e] uppercase tabular-nums">
                  {tags[idx] || "Bali"}
                </span>
                <span
                  aria-hidden="true"
                  className="font-serif text-[22px] leading-none font-[340] text-[#42554c] italic"
                >
                  0{idx + 1}
                </span>
              </div>
              <InlineHtml
                as="p"
                html={html}
                className="rp-prose text-[15.5px] leading-[1.66] text-[#1f332b] sm:text-[16px]"
              />
            </li>
          ))}
        </ol>

        <InlineHtml
          as="p"
          html={outroHtml}
          className="rp-prose mt-8 max-w-[66ch] text-[15.5px] leading-[1.64] text-[#2c3f37]"
        />
      </div>
    </section>
  );
}
