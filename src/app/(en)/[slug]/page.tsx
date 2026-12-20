import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata, pages } from "@/lib/site-data";
import { RetreatPage } from "@/components/RetreatPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.slice(1).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const idx = pages.findIndex((p) => p.slug === slug);
  if (idx <= 0) return {};
  return buildPageMetadata(idx, "en");
}

export default async function EnSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = pages.findIndex((p) => p.slug === slug);
  if (idx <= 0) notFound();
  return <RetreatPage pageIndex={idx} lang="en" />;
}
