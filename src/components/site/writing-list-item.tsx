import { ArrowUpRight, Clock } from "lucide-react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { Badge } from "@/components/ui/badge";
import type { WritingPostMeta } from "@/data/registry/writing";

export function WritingListItem({ post }: { post: WritingPostMeta }) {
  const date = new Intl.DateTimeFormat("en-IN", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.publishedAt));
  return (
    <li>
      <LinkHoverCard
        href={`/writing/${post.slug}`}
        previewTitle={post.title}
        description={post.summary}
        className="site-link-tile group grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-1.5 rounded-md px-1 py-3 sm:gap-x-4 sm:gap-y-2 sm:px-2 sm:py-4 outline-none transition-colors duration-500 focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[6.5rem_minmax(0,1fr)_auto] sm:gap-x-5 motion-reduce:transition-none"
      >
        <div className="col-span-full flex items-center gap-2 font-mono text-[11px] text-muted-foreground sm:col-span-1 sm:col-start-1 sm:row-start-1 sm:flex-col sm:items-start">
          <time dateTime={post.publishedAt}>{date}</time>
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden className="size-3" /> {post.readingTimeMinutes}{" "}
            min read
          </span>
        </div>
        <div className="min-w-0 sm:col-start-2 sm:row-start-1">
          <h3 className="text-base font-semibold leading-snug tracking-tight">
            {post.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {post.summary}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Badge
              variant="secondary"
              size="lg"
              className="max-w-full whitespace-normal"
            >
              {post.category}
            </Badge>
            {post.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs text-muted-foreground">
                #{tag}
              </span>
            ))}
          </div>
        </div>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:col-start-3 sm:row-start-1"
        />
      </LinkHoverCard>
    </li>
  );
}
