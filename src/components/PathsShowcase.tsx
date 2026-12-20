"use client";

import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { MagicCard } from "@/components/ui/magic-card";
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
 * Subtle desktop 3D tilt container (Recipes #9 + #10):
 * Combines perspective tilt on fine pointers with Magic UI MagicCard radial spotlight glow.
 */
function TiltSpotlightCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 220, damping: 24 });

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={prefersReduced ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      className="h-full will-change-transform"
    >
      <MagicCard
        gradientSize={260}
        gradientColor="#d6e69c"
        gradientOpacity={0.18}
        gradientFrom="#d6e69c"
        gradientTo="#224e3e"
        className="flex h-full flex-col rounded-2xl border border-[#11241d]/14 bg-[#fffef9] p-5 shadow-[var(--shadow-sm)] transition-shadow duration-300 hover:shadow-[var(--shadow-md)] sm:p-6"
      >
        {children}
      </MagicCard>
    </motion.div>
  );
}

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
      className="bg-[#f6f2ea] py-[var(--section-py)]"
    >
      <div className="rp-wrap">
        <div className="mb-10 grid items-end gap-6 lg:mb-14 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <div>
            <SectionEyebrow ruled>{eyebrow}</SectionEyebrow>
            <h2 className="max-w-[20ch] text-[#11241d]">{title}</h2>
          </div>
          <div className="rp-prose max-w-[46ch] space-y-3 text-[16px] leading-[1.6] text-[#42554c]">
            {leadHtmls.map((h, idx) => (
              <InlineHtml key={idx} as="p" html={h} />
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {items.map((item, idx) => (
            <motion.article
              key={item.href}
              initial={{ opacity: 1, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col"
            >
              <TiltSpotlightCard>
                <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-[#11241d]/10 pb-3">
                  <span
                    aria-hidden="true"
                    className="font-serif text-[34px] leading-none font-[340] tracking-[-0.04em] text-[#11241d] italic"
                  >
                    {item.indexLabel}
                  </span>
                  <span className="rp-label text-[10px] text-[#42554c]">
                    {item.tag}
                  </span>
                </div>

                <Link
                  href={item.href}
                  className="group relative block overflow-hidden rounded-xl bg-[#0b1511] no-underline"
                >
                  <div className="overflow-hidden [&_img]:aspect-[4/3] [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[&_img]:scale-[1.04]">
                    {item.image}
                  </div>
                  <span className="absolute inset-x-0 bottom-0 flex min-h-[48px] items-center justify-between gap-3 bg-gradient-to-t from-[#051510]/92 via-[#051510]/60 to-transparent px-4 pb-3.5 pt-12 text-[11px] font-semibold tracking-[0.14em] text-[#f6f2ea] uppercase">
                    <span>
                      {item.indexLabel} &nbsp;/&nbsp; {item.name}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#d6e69c] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col pt-5">
                  <InlineHtml
                    as="h3"
                    html={item.titleHtml}
                    className="mb-2.5 text-[24px] leading-[1.18] text-[#11241d] sm:text-[26px]"
                  />
                  <div className="rp-prose space-y-2.5 text-[15.5px] leading-[1.6] text-[#283b33]">
                    {item.bodyHtmls.map((html, bIdx) => (
                      <InlineHtml key={bIdx} as="p" html={html} />
                    ))}
                  </div>
                </div>
              </TiltSpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
