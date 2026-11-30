import type { Metadata } from "next";
import { Suspense } from "react";
import { getSection, type Section } from "@/lib/constants";
import { Listing } from "./Listing";
import { ListingSkeleton, PageHeader } from "./Misc";

type RawParams = Record<string, string | string[] | undefined>;

export function sectionMetadata(slug: Section): Metadata {
  const section = getSection(slug);
  return {
    title: section.title,
    description: section.description,
    alternates: { canonical: `/${slug}` },
  };
}

/** One layout for every section: a title, one line of description, the stories. */
export function SectionPage({ slug, searchParams }: { slug: Section; searchParams: Promise<RawParams> }) {
  const section = getSection(slug);
  return (
    <>
      <PageHeader title={section.title} description={section.description} />
      <div className="site-container pb-16">
        <Suspense fallback={<ListingSkeleton />}>
          <Listing section={slug} searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
