import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";

export interface PathItem {
  indexLabel: string;
  tag: string;
  name: string;
  href: string;
  titleHtml: string;
  bodyHtmls: string[];
  image: ReactNode;
}

/**
 * Editorial 3-column audience showcase: crisp 1px hairlines, clean 4:3 photography,
 * and unboxed typography on Travertine Linen. Zero 3D tilt or card clutter.
 */
export function PathsShowcase({
  eyebrow,
  title,
  leadHtmls,
  items,
}: {
  eyebrow: string;
  title: string;
  leadHtmls: string[];
  items: PathItem[];
}) {
  return (
    <section
      id="experiences"
      className="bg-[#ebe5d9] py-[var(--section-py)] text-[#11241d]"
    >
      <div className="rp-wrap">
        <div className="mb-12 grid items-end gap-6 lg:mb-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <SectionEyebrow ruled>{eyebrow}</SectionEyebrow>
            <h2 className="max-w-[20ch] text-[#11241d]">{title}</h2>
          </div>
          <div className="rp-prose max-w-[48ch] space-y-3 text-[16px] leading-[1.64] text-[#2c3f37]">
            {leadHtmls.map((h, idx) => (
              <InlineHtml key={idx} as="p" html={h} />
            ))}
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {items.map((item) => (
            <article
              key={item.href}
              className="flex h-full flex-col border-t border-[#11241d]/18 pt-5"
            >
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="font-serif text-[26px] leading-none font-[340] tracking-[-0.03em] text-[#11241d] italic"
                >
                  {item.indexLabel}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#42554c] uppercase">
                  {item.tag}
                </span>
              </div>

              <Link
                href={item.href}
                className="group relative block overflow-hidden rounded-[4px] bg-[#0b1511] no-underline"
              >
                <div className="overflow-hidden [&_img]:aspect-[4/3] [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[&_img]:scale-[1.03]">
                  {item.image}
                </div>
              </Link>

              <div className="flex flex-1 flex-col pt-5">
                <InlineHtml
                  as="h3"
                  html={item.titleHtml}
                  className="mb-2.5 text-[24px] leading-[1.18] text-[#11241d] sm:text-[26px]"
                />
                <div className="rp-prose flex-1 space-y-2.5 text-[15.5px] leading-[1.64] text-[#2c3f37]">
                  {item.bodyHtmls.map((html, bIdx) => (
                    <InlineHtml key={bIdx} as="p" html={html} />
                  ))}
                </div>

                <Link
                  href={item.href}
                  className="group mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-[#11241d]/35 pb-0.5 text-[14px] font-semibold text-[#11241d] no-underline transition-colors hover:border-[#11241d]"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
