import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HomeView } from "@/components/site/HomeView";
import { ListingSkeleton } from "@/components/site/Misc";
import { CREATOR_TYPES } from "@/lib/constants";

type Props = PageProps<"/for/[creator]">;

const find = (slug: string) => CREATOR_TYPES.find((c) => c.slug === slug);

// One page per audience, all built ahead of time.
export function generateStaticParams() {
  return CREATOR_TYPES.map((c) => ({ creator: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const audience = find((await params).creator);
  if (!audience) return { title: "Page not found", robots: { index: false } };
  return {
    title: `For ${audience.chip}`,
    description: `Creator economy news, interviews, case studies and guides for ${audience.label} in Pakistan.`,
    alternates: { canonical: `/for/${audience.slug}` },
  };
}

export default function AudiencePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="site-container py-10"><ListingSkeleton /></div>}>
      <AudienceContent params={params} />
    </Suspense>
  );
}

async function AudienceContent({ params }: Pick<Props, "params">) {
  const audience = find((await params).creator);
  if (!audience) notFound();
  return <HomeView creator={audience.value} />;
}
