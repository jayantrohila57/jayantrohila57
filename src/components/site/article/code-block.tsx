// biome-ignore-all lint/a11y/noNoninteractiveTabindex: the code scrolling region needs keyboard access.
"use client";

import { Check, Code2, Copy, WrapText } from "lucide-react";
import {
  type ComponentPropsWithoutRef,
  isValidElement,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = ComponentPropsWithoutRef<"pre"> & {
  icon?: string;
  allowCopy?: string;
};

export function ArticleCodeBlock({
  children,
  title,
  icon: _icon,
  className,
  allowCopy,
  tabIndex: _tabIndex,
  ...props
}: Props) {
  const root = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [copy, setCopy] = useState<"idle" | "copied" | "error">("idle");
  const [wrap, setWrap] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const language = isValidElement<{ className?: string }>(children)
    ? children.props.className?.match(/(?:^|\s)language-([\w-]+)/u)?.[1]
    : undefined;
  const label =
    language && language !== "plaintext" ? language.toUpperCase() : "Code";

  async function copyCode() {
    const value = root.current?.querySelector("code")?.textContent;
    if (value == null) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopy("copied");
    } catch {
      setCopy("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy("idle"), 1800);
  }

  return (
    <figure
      data-article-code=""
      data-wrap={wrap}
      className="article-code min-w-0 overflow-hidden rounded-lg border border-border bg-code"
    >
      <figcaption className="flex min-h-10 flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-3 text-xs">
        <Code2
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground"
        />
        <span className="min-w-0 flex-1 truncate font-medium" title={title}>
          {title || label}
        </span>
        {title && (
          <span className="font-mono text-[10px] text-muted-foreground uppercase">
            {label}
          </span>
        )}
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-pressed={wrap}
          aria-label="Wrap code lines"
          title="Wrap code lines"
          onClick={() => setWrap((value) => !value)}
          className={wrap ? "bg-muted" : undefined}
        >
          <WrapText aria-hidden="true" />
        </Button>
        {allowCopy !== "false" && (
          <Button
            type="button"
            size="lg"
            variant="ghost"
            onClick={copyCode}
            aria-label="Copy code"
          >
            {copy === "copied" ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
            <span>
              {copy === "copied"
                ? "Copied"
                : copy === "error"
                  ? "Retry"
                  : "Copy"}
            </span>
          </Button>
        )}
        <span role="status" className="sr-only">
          {copy === "copied"
            ? "Code copied"
            : copy === "error"
              ? "Could not copy code"
              : ""}
        </span>
      </figcaption>
      <section
        tabIndex={0}
        data-lenis-prevent-horizontal=""
        aria-label={title || label}
        className="overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <pre
          {...props}
          ref={root}
          className={cn("min-w-0 py-3 text-xs leading-6 sm:text-sm", className)}
        >
          {children}
        </pre>
      </section>
    </figure>
  );
}
