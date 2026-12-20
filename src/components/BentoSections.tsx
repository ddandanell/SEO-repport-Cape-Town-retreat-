import { Building2, Handshake, Layers, MapPin, Utensils } from "lucide-react";
import { InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";
import { cn } from "@/lib/utils";

/**
 * Recipe #7: Magic UI Bento Grid layout rhythm applied asymmetrically to Homepage
 * Pricing Scope (#scope) and Bali Locations (#locations).
 * Server Component with CSS hover elevation & subtle botanical border glow to keep
 * mobile hydration light and CLS = 0.000. Preserves 100% of copy, links, and headings.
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
  const icons = [Layers, Building2, Utensils, Handshake];
  const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-6", "md:col-span-6"];

  return (
    <section id="scope" className="bg-[#ebe5d9] py-[var(--section-py)] text-[#11241d]">
      <div className="rp-wrap">
        <div className="mb-10 max-w-[66ch] lg:mb-12">
          <SectionEyebrow ruled>{eyebrow}</SectionEyebrow>
          <h2 className="mb-4 max-w-[22ch] text-[#11241d]">{title}</h2>
          <p className="text-[16.5px] leading-[1.64] text-[#2c3f37]">{intro}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {itemsHtml.map((html, idx) => {
            const Icon = icons[idx] || Layers;
            return (
              <div
                key={idx}
                className={cn(
                  "group flex h-full flex-col justify-between gap-5 rounded-2xl border border-[#11241d]/12 bg-[#fffef9] p-6 shadow-[var(--shadow-sm)] transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#224e3e]/35 hover:shadow-[var(--shadow-md)] sm:p-7",
                  spans[idx] || "md:col-span-6"
                )}
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#11241d] text-[#d6e69c] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" strokeWidth={1.65} aria-hidden="true" />
                </div>
                <InlineHtml
                  as="p"
                  html={html}
                  className="rp-prose text-[15.5px] leading-[1.64] text-[#1f332b] sm:text-[16px]"
                />
              </div>
            );
          })}
        </div>

        <p className="mt-7 max-w-[62ch] text-[15.5px] font-medium text-[#2c3f37]">{outro}</p>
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
  const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

  return (
    <section id="locations" className="bg-[#f6f2ea] py-[var(--section-py)] text-[#11241d]">
      <div className="rp-wrap">
        <div className="mb-10 grid items-end gap-5 lg:mb-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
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

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {regionsHtml.map((html, idx) => (
            <div
              key={idx}
              className={cn(
                "group flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#11241d]/12 bg-[#fffef9] p-6 shadow-[var(--shadow-sm)] transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#224e3e]/35 hover:shadow-[var(--shadow-md)] sm:p-7",
                spans[idx] || "md:col-span-6"
              )}
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#11241d]/10 pb-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.1em] text-[#224e3e] uppercase tabular-nums">
                  <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />
                  {tags[idx] || "Bali"}
                </span>
                <span
                  aria-hidden="true"
                  className="font-serif text-[22px] font-normal text-[#11241d]/75 italic"
                >
                  0{idx + 1}
                </span>
              </div>
              <InlineHtml
                as="p"
                html={html}
                className="rp-prose text-[15.5px] leading-[1.64] text-[#1f332b] sm:text-[16px]"
              />
            </div>
          ))}
        </div>

        <InlineHtml
          as="p"
          html={outroHtml}
          className="rp-prose mt-7 max-w-[66ch] text-[15.5px] leading-[1.62] text-[#2c3f37]"
        />
      </div>
    </section>
  );
}
