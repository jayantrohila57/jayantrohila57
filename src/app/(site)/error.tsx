"use client";

import { useEffect } from "react";
import { SiteStatus } from "@/components/site/site-status";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("[portfolio] route error", error.digest ?? error.name);
  }, [error]);
  return <SiteStatus kind="error" retry={retry} />;
}
