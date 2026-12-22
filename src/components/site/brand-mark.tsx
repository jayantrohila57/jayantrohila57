import { Globe, Mail, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import {
  type Brand,
  brandForHref,
  brandForTechnology,
} from "@/data/registry/brands";
import { brandAssets } from "@/data/registry/svgl-assets";
import { cn } from "@/lib/utils";

export function BrandMark({
  brand,
  className,
  appearance = "auto",
}: {
  brand: Brand;
  className?: string;
  appearance?: "auto" | "dark";
}) {
  const asset = brandAssets[brand];
  const dark = "dark" in asset ? asset.dark : undefined;
  const followsTheme = appearance === "auto" && !!dark;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-grid size-4 shrink-0 place-items-center",
        className,
      )}
    >
      <Image
        alt=""
        src={appearance === "dark" && dark ? dark : asset.light}
        width={16}
        height={16}
        unoptimized
        className={cn(
          "size-full object-contain",
          followsTheme && "dark:hidden",
        )}
      />
      {followsTheme && dark && (
        <Image
          alt=""
          src={dark}
          width={16}
          height={16}
          unoptimized
          className="hidden size-full object-contain dark:block"
        />
      )}
    </span>
  );
}

export function LinkBrandMark({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  const brand = brandForHref(href);
  if (brand) return <BrandMark brand={brand} className={className} />;
  const actionIcon = href.startsWith("mailto:")
    ? Mail
    : href.startsWith("tel:")
      ? Phone
      : href.startsWith("https://wa.me/")
        ? MessageCircle
        : undefined;
  if (actionIcon) {
    const Icon = actionIcon;
    return (
      <Icon aria-hidden="true" className={cn("size-4 shrink-0", className)} />
    );
  }
  if (!/^https?:\/\//iu.test(href)) return null;
  return (
    <Globe
      aria-hidden="true"
      className={cn("size-4 shrink-0 text-muted-foreground", className)}
    />
  );
}

/** All technology badges get the verified brand mark or the same visual fallback. */
export function TechnologyMark({
  technology,
  className,
}: {
  technology: string;
  className?: string;
}) {
  const brand = brandForTechnology(technology);
  return (
    <span
      aria-hidden="true"
      data-technology-mark={brand ?? "fallback"}
      className={cn(
        "inline-grid size-4 shrink-0 place-items-center",
        className,
      )}
    >
      {brand ? (
        <BrandMark brand={brand} className="size-full" />
      ) : (
        <Globe aria-hidden className="size-full text-muted-foreground" />
      )}
    </span>
  );
}
