import type { ReactNode } from "react";
import { SectionEyebrow } from "@/components/BrandPrimitives";
import { StoryScrollEffects } from "@/components/StoryScrollEffects";
import { cn } from "@/lib/utils";

interface PinnedStorySectionProps {
  id: string;
  eyebrow: string;
  title: string;
  theme?: "ivory" | "obsidian" | "linen";
  reverse?: boolean;
  media?: ReactNode;
  children: ReactNode;
}

/**
 * Server Component editorial storytelling section:
 * - Zero prose duplication in RSC client flight payload
 * - Desktop sticky visual column + lazy-loaded StoryScrollEffects island
 *   (Recipe #2/#13/#14: aperture image reveal & staggered step reveals)
 */
export function PinnedStorySection({
  id,
  eyebrow,
  title,
  theme = "ivory",
  reverse = false,
  media,
  children,
}: PinnedStorySectionProps) {
  const isDark = theme === "obsidian";

  return (
    <section
      id={id}
      className={cn(
        "py-[var(--section-py)]",
        isDark
          ? "rp-grain rp-dark-surface bg-[#11241d] text-[#f2ede4]"
          : theme === "linen"
          ? "bg-[#ebe5d9] text-[#11241d]"
          : "bg-[#f6f2ea] text-[#11241d]"
      )}
    >
      <div className="rp-wrap">
        <div
          className={cn(
            "grid items-start gap-9 lg:gap-20 xl:gap-28",
            reverse ? "lg:grid-cols-[1fr_0.92fr]" : "lg:grid-cols-[0.92fr_1fr]"
          )}
        >
          <div
            className={cn(
              "lg:sticky lg:top-[calc(var(--header-h)+32px)]",
              reverse && "lg:col-start-2 lg:row-start-1"
            )}
          >
            <SectionEyebrow dark={isDark} ruled>
              {eyebrow}
            </SectionEyebrow>
            <h2
              className={cn(
                "max-w-[18ch]",
                isDark ? "text-[#f6f2ea]" : "text-[#11241d]"
              )}
            >
              {title}
            </h2>
            {media && (
              <div
                data-story-media=""
                className={cn(
                  "mt-6 overflow-hidden rounded-[14px] shadow-[var(--shadow-md)] lg:mt-8 [&_img]:max-h-[54svh] [&_img]:w-full [&_img]:object-cover",
                  isDark ? "border border-[#f2ede4]/14" : "border border-[#11241d]/10"
                )}
              >
                {media}
              </div>
            )}
          </div>

          <div
            className={cn(
              "rp-prose max-w-[64ch] space-y-5 text-[16px] leading-[1.66] sm:text-[16.5px]",
              isDark ? "rp-prose-dark text-[#e9e3d8]" : "text-[#1f332b]",
              reverse && "lg:col-start-1 lg:row-start-1"
            )}
          >
            {children}
          </div>
        </div>
      </div>
      <StoryScrollEffects sectionId={id} />
    </section>
  );
}
