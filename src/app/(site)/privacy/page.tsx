import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { generateStaticPageMetadata } from "@/config/metadata";
export const metadata: Metadata = generateStaticPageMetadata("/privacy");
export default function PrivacyPage() {
  return <LegalPage kind="privacy" />;
}
