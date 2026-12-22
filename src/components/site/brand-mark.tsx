import { Globe } from "lucide-react";
import Image from "next/image";
import { type Brand, brandForHref } from "@/data/registry/brands";
import { brandAssets } from "@/data/registry/svgl-assets";
import { cn } from "@/lib/utils";

export function BrandMark({
  brand,
  className,
}: {
  brand: Brand;
  className?: string;
}) {
  const asset = brandAssets[brand];
  const dark = "dark" in asset ? asset.dark : undefined;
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
        src={asset.light}
        width={16}
        height={16}
        unoptimized
        className={cn("size-full object-contain", dark && "dark:hidden")}
      />
      {dark && (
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
  if (!/^https?:\/\//iu.test(href)) return null;
  return (
    <Globe
      aria-hidden="true"
      className={cn("size-4 shrink-0 text-muted-foreground", className)}
    />
  );
}
