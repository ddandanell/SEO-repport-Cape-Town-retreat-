import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EMAIL, MAIL_HREF, PHONE, TEL_HREF, markSvgRaw, waHrefFor } from "@/lib/site-data";
import { BrandMark } from "@/components/BrandPrimitives";
import { QuickReachDock } from "@/components/SiteFooterAndDock";

export const metadata: Metadata = {
  title: "Page not found | Retreat Partners Bali",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="rp-grain rp-dark-surface flex min-h-screen flex-col justify-center bg-[#0b1511] text-[#f6f2ea]">
      <main className="rp-wrap py-20">
        <BrandMark svgMarkup={markSvgRaw} className="mb-6 h-[48px] w-[54px] text-[#d6e69c]" />
        <span className="rp-label rp-label-rule mb-4 text-[#d6e69c]">
          Retreat Partners &nbsp; / &nbsp; 404
        </span>
        <h1 className="max-w-[14ch] font-serif text-[clamp(44px,7vw,96px)] leading-[0.96] text-[#f6f2ea]">
          Let’s get <em className="text-[#e8f3bd] italic">back.</em>
        </h1>
        <p className="mt-5 mb-8 max-w-[46ch] text-[17px] text-[#cfc7ba]">
          This page may have moved. Explore our Bali retreats or contact the team about your villa.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#d6e69c] px-7 text-[15px] font-semibold text-[#0b1511] no-underline hover:bg-[#e8f3bd]"
          >
            <span>Explore retreats</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <Link
            href="/contact/"
            className="rp-link-u inline-flex min-h-[48px] items-center text-[15px] font-semibold text-[#f6f2ea] hover:text-[#e8f3bd]"
          >
            Get in touch
          </Link>
        </div>
        <p className="mt-8 text-[15px] text-[#cfc7ba]">
          <a href={TEL_HREF} className="underline hover:text-[#e8f3bd]">
            {PHONE}
          </a>{" "}
          ·{" "}
          <a href={MAIL_HREF} className="underline hover:text-[#e8f3bd]">
            {EMAIL}
          </a>
        </p>
      </main>
      <QuickReachDock
        pageIndex={0}
        reachAria="Call or WhatsApp Retreat Partners"
        waHref={waHrefFor("en")}
        waAria="Write to Retreat Partners on WhatsApp"
        waUs="WhatsApp us"
        telHref={TEL_HREF}
        callAria={`Call Retreat Partners at ${PHONE}`}
        phone={PHONE}
        callShort="Call"
      />
    </div>
  );
}
