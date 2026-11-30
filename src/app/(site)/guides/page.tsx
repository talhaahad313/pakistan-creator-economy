import { SectionPage, sectionMetadata } from "@/components/site/SectionPage";

export const metadata = sectionMetadata("guides");

export default function GuidesPage({ searchParams }: PageProps<"/guides">) {
  return <SectionPage slug="guides" searchParams={searchParams} />;
}
