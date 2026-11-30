import { StaticPageView, staticPageMetadata } from "@/components/site/StaticPageView";

export const generateMetadata = () => staticPageMetadata("about");

export default function AboutPage() {
  return <StaticPageView slug="about" />;
}
