"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { anchors } from "@/data/registry/anchors";
import { privacyNav, subscriptionsNav } from "@/data/registry/legal";
import { newsletterCopy as copy } from "@/data/registry/pages";
import { useOnlineStatus } from "@/hooks/use-online-status";
import { trackPortfolioEvent } from "@/lib/analytics/events";

export function NewsletterSignup({ available }: { available: boolean }) {
  const online = useOnlineStatus();
  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!available || status === "pending" || status === "success") return;
    if (!online) {
      setMessage(copy.offline);
      setStatus("error");
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("pending");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          website: data.get("website"),
        }),
      });
      if (!response.ok) {
        setStatus("error");
        setMessage(response.status === 400 ? copy.invalidEmail : copy.error);
        return;
      }
      trackPortfolioEvent({ name: "newsletter_signup" });
      form.reset();
      setStatus("success");
      setMessage(copy.success);
    } catch {
      setStatus("error");
      setMessage(copy.error);
    }
  }

  return (
    <section aria-labelledby={anchors.newsletter} className="grid gap-3">
      <div className="min-w-0">
        <SectionHeading
          id={anchors.newsletter}
          className="text-sm font-semibold tracking-tight outline-none"
        >
          {copy.title}
        </SectionHeading>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {copy.description}
        </p>
      </div>
      {available ? (
        <form
          onSubmit={subscribe}
          className="min-w-0"
          aria-busy={status === "pending"}
        >
          <div className="flex gap-2 sm:justify-end">
            <label htmlFor="newsletter-email" className="sr-only">
              {copy.emailLabel}
            </label>
            <Input
              id="newsletter-email"
              name="email"
              type="email"
              nativeInput
              autoComplete="email"
              maxLength={254}
              required
              disabled={!online || status === "pending" || status === "success"}
              placeholder={copy.placeholder}
              className="min-w-0 flex-1 [&_input]:h-9 [&_input]:text-sm pointer-coarse:[&_input]:h-[42px]"
              aria-describedby="newsletter-status"
            />
            <div hidden aria-hidden="true">
              <label htmlFor="newsletter-website">Website</label>
              <input
                id="newsletter-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <Button
              type="submit"
              size="xl"
              className="h-9 shrink-0 px-3 pointer-coarse:h-11"
              loading={status === "pending"}
              disabled={!online || status === "success" || status === "pending"}
            >
              {status === "success" ? copy.subscribedLabel : copy.submitLabel}
              {status === "success" ? (
                <CheckCircle2 data-icon="inline-end" aria-hidden />
              ) : (
                <ArrowRight data-icon="inline-end" aria-hidden />
              )}
            </Button>
          </div>
          <p
            id="newsletter-status"
            role="status"
            aria-live="polite"
            className={`mt-2 min-h-8 text-xs leading-relaxed ${status === "error" ? "text-destructive-foreground" : "text-muted-foreground"}`}
          >
            {!online ? copy.offline : message || copy.consent}{" "}
            <LinkHoverCard
              href={
                status === "success" ? subscriptionsNav.href : privacyNav.href
              }
              previewTitle={
                status === "success" ? subscriptionsNav.label : privacyNav.label
              }
              className="font-medium underline underline-offset-2"
            >
              {status === "success" ? subscriptionsNav.label : privacyNav.label}
            </LinkHoverCard>
          </p>
        </form>
      ) : (
        <div className="space-y-2">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {copy.unavailable}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              render={<LinkHoverCard href="/rss.xml" previewTitle="RSS feed" />}
            >
              RSS feed
            </Button>
            <Button
              variant="outline"
              render={
                <LinkHoverCard href="/contact" previewTitle="Get in touch" />
              }
            >
              Get in touch
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
