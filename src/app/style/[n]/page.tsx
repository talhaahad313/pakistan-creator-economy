import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { STYLE_OPTIONS } from "@/lib/constants";
import { MOCK_7 } from "../mock7";
import { MOCK_8, MOCK_9 } from "../mock8-9";
import { MOCKS } from "../mocks";

const PREVIEWS: Record<string, string> = { ...MOCKS, "7": MOCK_7, "8": MOCK_8, "9": MOCK_9 };

type Props = PageProps<"/style/[n]">;

// PREVIEW ONLY. Every style except 6 is a homepage preview; style 6 is the real site.
export function generateStaticParams() {
  return Object.keys(PREVIEWS).map((n) => ({ n }));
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
  const html = PREVIEWS[n];
  if (!html) notFound();
  // The markup is our own static design files (mocks.ts, mock7.ts, mock8-9.ts), not user input.
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
