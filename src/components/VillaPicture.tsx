import { getImageProps } from "next/image";
import type { ShotMeta } from "@/lib/site-data";
import { cn } from "@/lib/utils";

interface VillaPictureProps {
  shot: ShotMeta;
  pageIndex: number;
  shotIndex: number;
  lang: "en" | "id";
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}

const toAvif = (file: string) => `/assets/opt/${file.replace(/\.webp$/, ".avif")}`;
const toWebp = (file: string) => `/assets/${file}`;

/**
 * Renders an art-directed <picture> powered by Next.js getImageProps:
 * - AVIF primary source + WebP fallback
 * - Mobile portrait crop source matching original art direction
 * - Contact page ultra-narrow strip source (max-width: 590px portrait)
 * - Exact width/height attributes to guarantee CLS = 0.000
 */
export function VillaPicture({
  shot,
  pageIndex,
  shotIndex,
  lang,
  className,
  imgClassName,
  priority = false,
  sizes = "100vw",
}: VillaPictureProps) {
  const alt = lang === "id" && shot.altId ? shot.altId : shot.alt;
  const isHero = priority || shotIndex === 0;
  const isContactStrip = pageIndex === 6 && shotIndex === 0 && Boolean(shot.mobile);
  const stripWebp = "contact-retreat-partners-bali-villa-courtyard-entrance-mobile-strip.webp";

  const { props: imgProps } = getImageProps({
    src: toWebp(shot.file),
    alt,
    width: shot.width,
    height: shot.height,
    priority: isHero,
    loading: isHero ? "eager" : "lazy",
    decoding: isHero ? "sync" : "async",
    sizes,
  });

  return (
    <picture className={cn("block w-full", className)}>
      {isContactStrip && (
        <>
          <source
            media="(max-width:590px) and (orientation:portrait)"
            srcSet={toAvif(stripWebp)}
            type="image/avif"
          />
          <source
            media="(max-width:590px) and (orientation:portrait)"
            srcSet={toWebp(stripWebp)}
            type="image/webp"
          />
        </>
      )}
      {shot.mobile && (
        <>
          <source
            media="(max-width:650px) and (orientation:portrait)"
            srcSet={toAvif(shot.mobile)}
            type="image/avif"
          />
          <source
            media="(max-width:650px) and (orientation:portrait)"
            srcSet={toWebp(shot.mobile)}
            type="image/webp"
          />
        </>
      )}
      <source srcSet={toAvif(shot.file)} type="image/avif" />
      <img
        {...imgProps}
        alt={alt}
        fetchPriority={isHero ? "high" : undefined}
        className={cn(
          "block w-full object-cover",
          !imgClassName?.includes("h-full") && "h-auto",
          imgClassName
        )}
      />
    </picture>
  );
}
