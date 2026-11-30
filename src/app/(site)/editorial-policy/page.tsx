import { StaticPageView, staticPageMetadata } from "@/components/site/StaticPageView";

export const generateMetadata = () => staticPageMetadata("editorial-policy");

export default function EditorialPolicyPage() {
  return <StaticPageView slug="editorial-policy" />;
}
