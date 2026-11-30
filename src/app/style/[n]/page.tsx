import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { STYLE_OPTIONS } from "@/lib/constants";
import { MOCKS } from "../mocks";
import { WORKING_STYLES, renderHome } from "../working";

type Props = PageProps<"/style/[n]">;

// PREVIEW ONLY. Styles 1 to 5 are static homepage previews. Styles 7 to 10 are
// working pages that read the site's stories. Style 6 is the real site.
export function generateStaticParams() {
  return [...Object.keys(MOCKS), ...WORKING_STYLES].map((n) => ({ n }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params;
  const style = STYLE_OPTIONS.find((s) => String(s.n) === n);
  return { title: style ? `Style ${style.n}: ${style.name}` : "Style not found" };
}

export default function StylePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Preview params={params} />
    </Suspense>
  );
}

async function Preview({ params }: Pick<Props, "params">) {
  const { n } = await params;
  const working = renderHome(n);
  if (working) return working;
  const html = MOCKS[n];
  if (!html) notFound();
  // The markup is our own static design file (mocks.ts), not user input.
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
