import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { identityPageTitle } from "@/data/registry/identity";
import { privacyNav } from "@/data/registry/legal";
export const metadata: Metadata = {
  title: identityPageTitle(privacyNav.label),
};
export default function PrivacyPage() {
  return <LegalPage kind="privacy" />;
}
