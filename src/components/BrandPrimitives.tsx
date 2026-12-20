import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

/** Inline brand sun/water emblem loaded directly from web/assets/mark.svg */
export function BrandMark({
  svgMarkup,
  className,
}: {
  svgMarkup: string;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center [&>svg]:h-full [&>svg]:w-full", className)}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}

/** Single consistent icon wrapper for WhatsApp brand link using Lucide MessageCircle */
export function WhatsAppIcon({ className }: { className?: string }) {
  return <MessageCircle className={cn("h-4 w-4 shrink-0", className)} strokeWidth={1.75} aria-hidden="true" />;
}

/** Compact rich-text paragraph renderer preserving exact inline links and bold tags */
export function InlineHtml({
  html,
  as = "span",
  className,
  id,
}: {
  html: string;
  as?: "span" | "p" | "div" | "h3" | "li";
  className?: string;
  id?: string;
}) {
  const Tag = as;
  return <Tag id={id} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function SectionEyebrow({
  children,
  dark = false,
  ruled = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  ruled?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rp-label mb-4",
        ruled && "rp-label-rule",
        dark ? "text-[#d6e69c]" : "text-[#224e3e]",
        className
      )}
    >
      {children}
    </span>
  );
}
