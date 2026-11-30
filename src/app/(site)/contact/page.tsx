import { StaticPageView, staticPageMetadata } from "@/components/site/StaticPageView";

export const generateMetadata = () => staticPageMetadata("contact");

export default function ContactPage() {
  return <StaticPageView slug="contact" />;
}
