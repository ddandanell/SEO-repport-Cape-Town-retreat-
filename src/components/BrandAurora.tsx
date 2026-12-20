import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BrandAuroraProps {
  className?: string;
  children?: ReactNode;
  variant?: "hero" | "closing";
}

/**
 * Brand-tuned adaptation of Aceternity AuroraBackground using strictly
 * Retreat Partners Bali Volcanic Obsidian, Deep Pine, and muted Gilt tones.
 * Renders as a non-semantic div (no nested <main>) and pauses on reduced motion.
 */
export function BrandAurora({
  className,
  children,
  variant = "hero",
}: BrandAuroraProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      <div
        className={cn(
          "animate-aurora absolute -inset-[12%] will-change-transform motion-reduce:hidden",
          variant === "hero" ? "opacity-35" : "opacity-45"
        )}
        style={{
          backgroundImage:
            variant === "hero"
              ? "repeating-linear-gradient(108deg, rgba(17,36,29,0.92) 8%, rgba(33,74,57,0.52) 18%, rgba(214,230,156,0.16) 26%, rgba(11,21,17,0.92) 34%, rgba(24,58,45,0.44) 44%)"
              : "repeating-linear-gradient(104deg, rgba(11,21,17,0.95) 8%, rgba(34,76,59,0.56) 20%, rgba(232,243,189,0.18) 30%, rgba(11,21,17,0.95) 40%)",
          backgroundSize: "240% 180%",
          maskImage:
            variant === "hero"
              ? "radial-gradient(ellipse 85% 75% at 88% 12%, black 15%, transparent 72%)"
              : "radial-gradient(ellipse 75% 70% at 50% 0%, black 15%, transparent 76%)",
          WebkitMaskImage:
            variant === "hero"
              ? "radial-gradient(ellipse 85% 75% at 88% 12%, black 15%, transparent 72%)"
              : "radial-gradient(ellipse 75% 70% at 50% 0%, black 15%, transparent 76%)",
        }}
      />
      {children}
    </div>
  );
}
