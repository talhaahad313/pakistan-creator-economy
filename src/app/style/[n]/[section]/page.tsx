import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SECTIONS } from "@/lib/constants";
import { WORKING_STYLES, isWorkingStyle, renderSection } from "../../working";

type Props = PageProps<"/style/[n]/[section]">;

const find = (slug: string) => SECTIONS.find((s) => s.slug === slug);

// PREVIEW ONLY. Section pages for the working preview styles (7 to 10).
export function generateStaticParams() {
  return WORKING_STYLES.flatMap((n) => SECTIONS.map((s) => ({ n, section: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n, section } = await params;
  const info = find(section);
  return { title: info && isWorkingStyle(n) ? `${info.title} (style ${n})` : "Page not found" };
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
  const page = info ? renderSection(n, info.slug) : null;
  if (!page) notFound();
  return page;
}
