import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-data";
import { RetreatPage } from "@/components/RetreatPage";

export const metadata: Metadata = buildPageMetadata(0, "en");

export default function HomePage() {
  return <RetreatPage pageIndex={0} lang="en" />;
}
