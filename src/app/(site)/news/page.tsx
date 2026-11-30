import { SectionPage, sectionMetadata } from "@/components/site/SectionPage";

export const metadata = sectionMetadata("news");

export default function NewsPage({ searchParams }: PageProps<"/news">) {
  return <SectionPage slug="news" searchParams={searchParams} />;
}
