import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  FileText,
  FolderCode,
  GitFork,
  GraduationCap,
  Heart,
  Mail,
  NotebookPen,
  UserRound,
} from "lucide-react";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { Frame, FramePanel } from "@/components/ui/frame";
import { cn } from "@/lib/utils";

const localIcons = {
  "/experience": BriefcaseBusiness,
  "/education": GraduationCap,
  "/personal": Heart,
  "/skills": Code2,
  "/work": FolderCode,
  "/resume": FileText,
  "/about": UserRound,
  "/contact": Mail,
  "/writing": NotebookPen,
  "/open-source": GitFork,
  "/updates": CalendarDays,
};

export function IndexLinks({
  items,
  label,
}: {
  items: {
    title: string;
    href: string;
    description?: string;
    meta?: string;
    external?: boolean;
  }[];
  label: string;
}) {
  return (
    <Frame data-mobile-index-frame="" className="border border-border p-1.5">
      <FramePanel className="p-0">
        <ul
          aria-label={label}
          className={cn(
            "grid min-w-0 gap-px overflow-hidden rounded-lg bg-border",
            items.length > 1 && "sm:grid-cols-2",
          )}
        >
          {items.map((item) => {
            const LocalIcon =
              localIcons[item.href as keyof typeof localIcons] ??
              (item.href.startsWith("/work/") ? FolderCode : FileText);
            const className =
              "site-link-tile group flex h-full min-h-14 sm:min-h-24 items-start gap-3 bg-background px-2 py-3 sm:px-4 sm:py-4 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-5";
            const content = (
              <>
                <span className="site-tile-icon">
                  {item.href.startsWith("/") ? (
                    <LocalIcon aria-hidden className="size-4" />
                  ) : (
                    <LinkBrandMark href={item.href} className="size-4" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    {item.title}
                  </span>
                  {item.description && (
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                  {item.meta && (
                    <span className="mt-1 block font-mono text-[11px] text-muted-foreground">
                      {item.meta}
                    </span>
                  )}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </>
            );
            return (
              <li
                key={item.href}
                className={cn(
                  "min-w-0 bg-background",
                  items.length % 2 === 1 && "last:sm:col-span-2",
                )}
              >
                <LinkHoverCard
                  className={className}
                  href={item.href}
                  previewTitle={item.title}
                  description={item.description ?? item.meta}
                >
                  {content}
                </LinkHoverCard>
              </li>
            );
          })}
        </ul>
      </FramePanel>
    </Frame>
  );
}
