import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { identityPageTitle } from "@/data/registry/identity";
import { termsNav } from "@/data/registry/legal";
export const metadata: Metadata = { title: identityPageTitle(termsNav.label) };
export default function TermsPage() {
  return <LegalPage kind="terms" />;
}
