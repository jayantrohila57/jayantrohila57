import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { generateStaticPageMetadata } from "@/config/metadata";
export const metadata: Metadata = generateStaticPageMetadata("/terms");
export default function TermsPage() {
  return <LegalPage kind="terms" />;
}
