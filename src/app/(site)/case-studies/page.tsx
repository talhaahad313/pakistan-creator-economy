import { SectionPage, sectionMetadata } from "@/components/site/SectionPage";

export const metadata = sectionMetadata("case-studies");

export default function CaseStudiesPage({ searchParams }: PageProps<"/case-studies">) {
  return <SectionPage slug="case-studies" searchParams={searchParams} />;
}
