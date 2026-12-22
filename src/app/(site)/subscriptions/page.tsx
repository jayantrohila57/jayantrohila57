import type { Metadata } from "next";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { generateStaticPageMetadata } from "@/config/metadata";
import { legalPages } from "@/data/registry/legal";
import { emailNav } from "@/data/registry/navigation";
import {
  getManagedSubscription,
  newsletterCookie,
  unsubscribeNewsletter,
} from "@/lib/newsletter/store";

const page = legalPages.subscriptions;
export const metadata: Metadata = generateStaticPageMetadata("/subscriptions");

async function unsubscribe() {
  "use server";
  await unsubscribeNewsletter((await cookies()).get(newsletterCookie)?.value);
  revalidatePath(page.nav.href);
}

export default function SubscriptionPage() {
  return (
    <PageFrame
      path={page.nav.href}
      title={page.nav.label}
      eyebrow={page.eyebrow}
      description={page.description}
    >
      <PageSection id="subscription-preferences" title={page.sectionTitle}>
        <Suspense
          fallback={
            <div
              role="status"
              aria-label="Loading subscription preferences"
              className="space-y-3"
            >
              <Skeleton className="h-4 w-64 max-w-full" />
              <Skeleton className="h-8 w-32" />
            </div>
          }
        >
          <SubscriptionPreferences />
        </Suspense>
      </PageSection>
    </PageFrame>
  );
}

async function SubscriptionPreferences() {
  const subscription = await getManagedSubscription(
    (await cookies()).get(newsletterCookie)?.value,
  ).catch(() => null);
  return (
    <div className="max-w-xl space-y-4">
      {subscription && (
        <p className="break-all text-sm font-medium">{subscription.email}</p>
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
  );
}
