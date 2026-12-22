import type { Metadata } from "next";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { Button } from "@/components/ui/button";
import { identityPageTitle } from "@/data/registry/identity";
import { legalPages } from "@/data/registry/legal";
import { emailNav } from "@/data/registry/navigation";
import {
  getManagedSubscription,
  newsletterCookie,
  unsubscribeNewsletter,
} from "@/lib/newsletter/store";

const page = legalPages.subscriptions;
export const metadata: Metadata = {
  title: identityPageTitle(page.nav.label),
  robots: { index: false, follow: false },
};

async function unsubscribe() {
  "use server";
  await unsubscribeNewsletter((await cookies()).get(newsletterCookie)?.value);
  revalidatePath(page.nav.href);
}

export default async function SubscriptionPage() {
  const subscription = await getManagedSubscription(
    (await cookies()).get(newsletterCookie)?.value,
  ).catch(() => null);
  return (
    <PageFrame
      path={page.nav.href}
      title={page.nav.label}
      eyebrow={page.eyebrow}
      description={page.description}
    >
      <PageSection id="subscription-preferences" title={page.sectionTitle}>
        <div className="max-w-xl space-y-4">
          {subscription && (
            <p className="break-all text-sm font-medium">
              {subscription.email}
            </p>
          )}
          <p className="text-sm leading-relaxed text-muted-foreground">
            {subscription
              ? subscription.unsubscribed
                ? page.optedOut
                : page.pending
              : page.noSession}
          </p>
          {subscription && !subscription.unsubscribed && (
            <form action={unsubscribe}>
              <Button variant="outline" size="xl" type="submit">
                {page.unsubscribe}
              </Button>
            </form>
          )}
          <LinkHoverCard
            href={emailNav.href}
            previewTitle={page.contact}
            className="text-sm font-medium underline underline-offset-4"
          >
            {page.contact}
          </LinkHoverCard>
        </div>
      </PageSection>
    </PageFrame>
  );
}
