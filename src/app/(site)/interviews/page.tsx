import { SectionPage, sectionMetadata } from "@/components/site/SectionPage";

export const metadata = sectionMetadata("interviews");

export default function InterviewsPage({ searchParams }: PageProps<"/interviews">) {
  return <SectionPage slug="interviews" searchParams={searchParams} />;
}
