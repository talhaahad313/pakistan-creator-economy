import type { Metadata } from "next";
import { Suspense } from "react";
import { Listing } from "@/components/site/Listing";
import { ListingSkeleton, PageHeader } from "@/components/site/Misc";

export const metadata: Metadata = {
  title: "Latest creator economy news",
  description:
    "Creator economy news and industry developments from Pakistan, South Asia, Southeast Asia, the Middle East and the world, with a short explanation of why each one matters.",
  alternates: { canonical: "/latest" },
};

export default function LatestPage({ searchParams }: PageProps<"/latest">) {
  return (
    <>
      <PageHeader
        kicker="News archive"
        title="Latest"
        description="Creator economy developments from Pakistan and the world. Every story links to its original source."
      />
      <div className="site-container pb-20">
        <Suspense fallback={<ListingSkeleton />}>
          <Listing section="latest" basePath="/latest" searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
