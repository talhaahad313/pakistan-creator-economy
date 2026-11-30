import { StaticPageView, staticPageMetadata } from "@/components/site/StaticPageView";

export const generateMetadata = () => staticPageMetadata("privacy");

export default function PrivacyPage() {
  return <StaticPageView slug="privacy" />;
}
