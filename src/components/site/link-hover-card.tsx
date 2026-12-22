"use client";

import { ImageIcon, Link2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type ComponentPropsWithRef, type ReactElement, useState } from "react";
import { BrandMark, LinkBrandMark } from "@/components/site/brand-mark";
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@/components/ui/preview-card";
import { brandForHref } from "@/data/registry/brands";
import { publicIdentity } from "@/data/registry/identity";
import type { LinkPreviewData } from "@/lib/link-preview/types";
import { cn } from "@/lib/utils";

const requests = new Map<
  string,
  { until: number; promise: Promise<LinkPreviewData> }
>();

function loadPreview(href: string) {
  const cached = requests.get(href);
  if (cached && cached.until > Date.now()) return cached.promise;
  if (requests.size >= 150) {
    const first = requests.keys().next().value;
    if (first !== undefined) requests.delete(first);
  }
  const promise = fetch(`/api/link-preview?${new URLSearchParams({ href })}`, {
    credentials: "omit",
    signal: AbortSignal.timeout(6500),
  })
    .then(
      (response): Promise<LinkPreviewData> =>
        response.ok ? response.json() : Promise.resolve({}),
    )
    .catch(() => ({}));
  requests.set(href, { until: Date.now() + 5 * 60 * 1000, promise });
  return promise;
}

export type LinkHoverCardProps = Omit<ComponentPropsWithRef<"a">, "href"> & {
  href: string;
  previewTitle: string;
  description?: string;
  render?: ReactElement;
  align?: "start" | "center" | "end";
};

export function LinkHoverCard({
  href,
  previewTitle,
  description,
  render,
  align = "start",
  children,
  title: _nativeTitle,
  ...linkProps
}: LinkHoverCardProps) {
  const [resolved, setResolved] = useState<{
    href: string;
    data: LinkPreviewData;
  }>();
  const [badImage, setBadImage] = useState("");
  const [loadedImage, setLoadedImage] = useState("");
  const [badLogo, setBadLogo] = useState("");
  const metadata = resolved?.href === href ? resolved.data : undefined;
  const isExternal = /^https:\/\//iu.test(href);
  const host = isExternal
    ? new URL(href).hostname.replace(/^www\./u, "")
    : undefined;
  const supported =
    (isExternal && !href.startsWith("https://wa.me/")) ||
    (href.startsWith("/") && !href.startsWith("//"));
  const image = metadata?.image !== badImage ? metadata?.image : undefined;
  const logo = metadata?.logo !== badLogo ? metadata?.logo : undefined;
  const brand = brandForHref(href);
  const loading = !metadata || Boolean(image && loadedImage !== image);
  const fade = "motion-safe:transition-opacity motion-safe:duration-200";

  function preview(open: boolean) {
    if (!open || resolved?.href === href) return;
    void loadPreview(href).then((data) => setResolved({ href, data }));
  }

  if (!supported)
    return (
      <a {...linkProps} href={href}>
        {children}
      </a>
    );

  return (
    <PreviewCard onOpenChange={preview}>
      <PreviewCardTrigger
        {...linkProps}
        href={href}
        delay={450}
        closeDelay={140}
        render={
          render ??
          (isExternal || linkProps.download ? undefined : <Link href={href} />)
        }
      >
        {children}
      </PreviewCardTrigger>
      <PreviewCardPopup
        align={align}
        aria-busy={loading}
        sideOffset={6}
        className="block w-76 max-w-[min(19rem,calc(100vw-1.5rem))] overflow-hidden p-0 text-left motion-reduce:transition-none"
      >
        <div
          data-preview-media=""
          aria-hidden="true"
          className="relative grid aspect-[1.91] w-full place-items-center overflow-hidden border-b border-border bg-muted/55"
        >
          {!loading && !image && (
            <span
              data-preview-fallback=""
              className="grid size-9 place-items-center rounded-lg border border-border bg-background/65 text-muted-foreground"
            >
              <ImageIcon className="size-4" />
            </span>
          )}
          <span
            data-preview-skeleton="media"
            className={cn(
              "pointer-events-none absolute inset-0 bg-muted",
              fade,
              loading ? "opacity-100 motion-safe:animate-pulse" : "opacity-0",
            )}
          />
          {image && (
            <Image
              key={image}
              alt=""
              src={image}
              unoptimized
              fill
              loading="eager"
              className={cn(
                "object-cover",
                fade,
                loading ? "opacity-0" : "opacity-100",
              )}
              onLoad={() => setLoadedImage(image)}
              onError={() => setBadImage(image)}
            />
          )}
        </div>
        <div className="relative p-3">
          <div
            aria-hidden={loading || undefined}
            className={cn(
              "space-y-1.5",
              fade,
              loading ? "opacity-0" : "opacity-100",
            )}
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {brand ? (
                <BrandMark brand={brand} />
              ) : logo ? (
                <Image
                  src={logo}
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  className="size-4 shrink-0 rounded-sm object-contain"
                  onError={() => setBadLogo(logo)}
                />
              ) : isExternal ? (
                <LinkBrandMark href={href} />
              ) : (
                <Link2 aria-hidden className="size-4 shrink-0" />
              )}
              <span className="truncate">
                {metadata?.siteName ?? host ?? publicIdentity.name}
              </span>
            </div>
            <p className="line-clamp-2 h-[2lh] text-sm leading-snug font-semibold text-popover-foreground">
              {metadata?.title ?? previewTitle}
            </p>
            {isExternal && (
              <p
                className="h-[1lh] truncate text-xs text-muted-foreground"
                title={previewTitle}
              >
                {metadata?.title && metadata.title !== previewTitle
                  ? previewTitle
                  : host}
              </p>
            )}
            <p className="line-clamp-3 h-[3lh] text-xs leading-relaxed text-muted-foreground">
              {metadata?.description ?? description}
            </p>
          </div>
          <div
            aria-hidden="true"
            data-preview-skeleton="details"
            className={cn(
              "pointer-events-none absolute inset-3 space-y-1.5",
              fade,
              loading ? "opacity-100 motion-safe:animate-pulse" : "opacity-0",
            )}
          >
            <div className="flex h-4 items-center gap-2">
              <span className="size-4 rounded-sm bg-muted" />
              <span className="h-2.5 w-16 rounded-sm bg-muted" />
            </div>
            <div className="grid h-[2lh] content-center gap-1.5 text-sm leading-snug">
              <span className="h-2.5 w-4/5 rounded-sm bg-muted" />
              <span className="h-2.5 w-1/2 rounded-sm bg-muted" />
            </div>
            {isExternal && (
              <div className="flex h-[1lh] items-center text-xs">
                <span className="h-2 w-20 rounded-sm bg-muted" />
              </div>
            )}
            <div className="grid h-[3lh] content-center gap-1.5 text-xs leading-relaxed">
              <span className="h-2 w-full rounded-sm bg-muted" />
              <span className="h-2 w-11/12 rounded-sm bg-muted" />
              <span className="h-2 w-2/3 rounded-sm bg-muted" />
            </div>
          </div>
        </div>
      </PreviewCardPopup>
    </PreviewCard>
  );
}
