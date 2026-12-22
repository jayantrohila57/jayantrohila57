"use client";

import { WifiOff } from "lucide-react";
import { systemCopy } from "@/data/registry/system-copy";
import { useOnlineStatus } from "@/hooks/use-online-status";

export function NetworkStatus() {
  const online = useOnlineStatus();
  return (
    <div
      role="status"
      aria-live="polite"
      className={
        online
          ? "sr-only"
          : "pointer-events-none fixed top-16 left-1/2 z-40 flex w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 items-center gap-2 rounded-lg border border-border bg-popover px-3 py-2 text-xs text-muted-foreground shadow-md"
      }
    >
      {!online && <WifiOff aria-hidden className="size-4 shrink-0" />}
      {online ? null : (
        <span>
          <strong className="font-medium text-foreground">
            {systemCopy.offline.title}.
          </strong>{" "}
          {systemCopy.offline.description}
        </span>
      )}
    </div>
  );
}
