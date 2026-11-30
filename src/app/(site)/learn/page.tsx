import type { Metadata } from "next";
import { Suspense } from "react";
import { Listing } from "@/components/site/Listing";
import { ListingSkeleton, PageHeader } from "@/components/site/Misc";

export const metadata: Metadata = {
  title: "Learn: interview breakdowns, case studies and playbooks",
  description:
    "Interview breakdowns, creator case studies, practical playbooks and explainers to help Pakistani creators build better content businesses.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage({ searchParams }: PageProps<"/learn">) {
  return (
    <>
      <PageHeader
        kicker="Knowledge library"
        title="Learn"
        description="Interview breakdowns, case studies, playbooks and explainers. Lessons from people who have built something, written so you can apply them."
      />
      <div className="site-container pb-20">
        <Suspense fallback={<ListingSkeleton />}>
          <Listing section="learn" basePath="/learn" searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
