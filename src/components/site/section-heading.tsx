import type { ComponentPropsWithoutRef } from "react";
import { SectionPermalink } from "@/components/site/section-permalink";
import { cn } from "@/lib/utils";

export function SectionHeading({
  as: Tag = "h2",
  permalink = true,
  id,
  label,
  children,
  className,
  ...props
}: Omit<ComponentPropsWithoutRef<"h2">, "id"> & {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  id: string;
  label?: string;
  permalink?: boolean;
}) {
  return (
    <Tag
      {...props}
      id={id}
      aria-labelledby={`${id}-heading-label`}
      data-section-anchor=""
      tabIndex={-1}
      className={cn("flex scroll-mt-24 items-baseline gap-1.5", className)}
    >
      <span className="group/heading inline-flex min-w-0 items-baseline gap-1.5">
        <span
          id={`${id}-heading-label`}
          className="min-w-0 [overflow-wrap:anywhere]"
        >
          {children}
        </span>
        {permalink && (
          <SectionPermalink
            id={id}
            label={
              label ?? (typeof children === "string" ? children : undefined)
            }
          />
        )}
      </span>
    </Tag>
  );
}
