import { ArrowUpRight, Info, Lightbulb, TriangleAlert } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

export function ArticleLink({
  href,
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  if (!href || !/^(https?:\/\/|\/)/u.test(href))
    return (
      <a {...props} href={href}>
        {children}
      </a>
    );
  return (
    <LinkHoverCard
      {...props}
      href={href}
      previewTitle={typeof children === "string" ? children : href}
      className="underline decoration-border underline-offset-4 hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </LinkHoverCard>
  );
}

export function ArticleCallout({
  title,
  type = "note",
  children,
}: {
  title: string;
  type?: "note" | "tip" | "warning";
  children: ReactNode;
}) {
  const Icon =
    type === "warning" ? TriangleAlert : type === "tip" ? Lightbulb : Info;
  return (
    <Alert
      role="note"
      variant={type === "warning" ? "warning" : "default"}
      className="gap-2 px-3 py-3 text-sm"
    >
      <Icon aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="text-sm leading-relaxed">
        {children}
      </AlertDescription>
    </Alert>
  );
}

export function ArticleTable({
  className,
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div
      className="min-w-0 overflow-x-auto rounded-lg border border-border"
      data-lenis-prevent-horizontal=""
    >
      <table
        {...props}
        className={cn(
          "min-w-full border-collapse text-sm [&_th]:bg-muted/50 [&_th]:text-start [&_th]:font-semibold [&_td]:border-t [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_th]:px-3 [&_th]:py-2",
          className,
        )}
      />
    </div>
  );
}

export function ReferenceLink({
  label,
  href,
  description,
}: {
  label: string;
  href: string;
  description?: string;
}) {
  return (
    <LinkHoverCard
      href={href}
      previewTitle={label}
      description={description}
      className="group flex min-h-10 items-start gap-3 rounded-md py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring hover:text-foreground"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-medium underline-offset-4 group-hover:underline">
          {label}
        </span>
        {description && (
          <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
            {description}
          </span>
        )}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
      />
    </LinkHoverCard>
  );
}
