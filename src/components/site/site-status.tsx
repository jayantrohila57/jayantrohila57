import {
  ArrowLeft,
  ArrowRight,
  FileQuestion,
  RefreshCw,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { systemCopy } from "@/data/registry/system-copy";

export function SiteStatus({
  kind,
  retry,
}: {
  kind: "notFound" | "error";
  retry?: () => void;
}) {
  const copy = systemCopy[kind];
  const Icon = kind === "notFound" ? FileQuestion : TriangleAlert;
  return (
    <section
      aria-labelledby="site-status-title"
      className="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="max-w-md">
        <div className="mb-6 flex size-12 items-center justify-center rounded-lg border border-border bg-muted">
          <Icon aria-hidden className="size-6 text-muted-foreground" />
        </div>
        <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
          {copy.code}
        </p>
        <h1
          id="site-status-title"
          className="mt-3 text-4xl font-semibold tracking-tight text-balance"
        >
          {copy.title}
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {copy.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {retry && (
            <Button size="xl" onClick={retry}>
              <RefreshCw data-icon="inline-start" aria-hidden />
              {systemCopy.error.retry}
            </Button>
          )}
          <Button
            size="xl"
            variant={retry ? "outline" : "default"}
            render={<Link href="/" />}
          >
            <ArrowLeft data-icon="inline-start" aria-hidden />
            {copy.home}
          </Button>
          {kind === "notFound" && (
            <Button size="xl" variant="outline" render={<Link href="/work" />}>
              {systemCopy.notFound.explore}
              <ArrowRight data-icon="inline-end" aria-hidden />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export function SiteLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="mx-auto min-h-[66vh] w-full max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8"
    >
      <span className="sr-only">{systemCopy.loading}</span>
      <div aria-hidden className="space-y-8">
        <Skeleton className="h-4 w-36 motion-reduce:animate-none" />
        <div className="space-y-3 border-b border-border pb-8">
          <Skeleton className="h-3 w-24 motion-reduce:animate-none" />
          <Skeleton className="h-10 w-3/5 max-w-sm motion-reduce:animate-none" />
          <Skeleton className="h-4 w-full max-w-lg motion-reduce:animate-none" />
          <Skeleton className="h-4 w-3/4 max-w-md motion-reduce:animate-none" />
        </div>
        {["first", "second", "third"].map((item) => (
          <div key={item} className="space-y-3">
            <Skeleton className="h-5 w-40 motion-reduce:animate-none" />
            <Skeleton className="h-4 w-full max-w-2xl motion-reduce:animate-none" />
            <Skeleton className="h-4 w-4/5 max-w-xl motion-reduce:animate-none" />
          </div>
        ))}
      </div>
    </div>
  );
}
