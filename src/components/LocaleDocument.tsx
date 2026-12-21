import type { ReactNode } from "react";
import type { Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SereneScrollReveal } from "@/components/SereneScrollReveal";
import { RpScrollProgress } from "@/components/RpScrollProgress";
import "@/app/globals.css";

const newsreader = localFont({
  src: [
    { path: "../../web/assets/newsreader.woff2", weight: "200 800", style: "normal" },
    { path: "../../web/assets/italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--rp-font-serif",
  display: "swap",
  preload: true,
});

const dmSans = localFont({
  src: [{ path: "../../web/assets/dm-sans.woff2", weight: "100 1000", style: "normal" }],
  variable: "--rp-font-sans",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11241d",
};

export function LocaleDocument({ lang, children }: { lang: "en" | "id"; children: ReactNode }) {
  return (
    <html lang={lang} className={`${newsreader.variable} ${dmSans.variable}`}>
      <body id="top" className="font-sans antialiased">
        <RpScrollProgress />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N6JQRMCF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <SmoothScrollProvider>
          <SereneScrollReveal />
          {children}
        </SmoothScrollProvider>
        <Script src="/assets/gtm.js" strategy="lazyOnload" />
        <Script src="/assets/analytics.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
