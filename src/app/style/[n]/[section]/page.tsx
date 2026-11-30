import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SECTIONS } from "@/lib/constants";
import { FESTIVAL_STYLES, FestivalSection, FestivalShell, isFestivalStyle } from "../../festival";

type Props = PageProps<"/style/[n]/[section]">;

const find = (slug: string) => SECTIONS.find((s) => s.slug === slug);

// PREVIEW ONLY. Section pages for styles 7 to 9.
export function generateStaticParams() {
  return FESTIVAL_STYLES.flatMap((n) => SECTIONS.map((s) => ({ n, section: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n, section } = await params;
  const info = find(section);
  return { title: info && isFestivalStyle(n) ? `${info.title} (style ${n})` : "Page not found" };
}

export default function StyleSectionPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<Props, "params">) {
  const { n, section } = await params;
  const info = find(section);
  if (!isFestivalStyle(n) || !info) notFound();
  return (
    <FestivalShell v={n}>
      <FestivalSection v={n} section={info.slug} />
    </FestivalShell>
  );
}
