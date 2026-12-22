"use client";

import "./globals.css";
import { ThemeProvider } from "next-themes";
import { useEffect } from "react";
import { SiteStatus } from "@/components/site/site-status";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("[portfolio] root error", error.digest ?? error.name);
  }, [error]);
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="relative isolate"
        style={{ fontFamily: "system-ui, sans-serif" }}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="jayant-theme"
        >
          <SiteStatus kind="error" retry={retry} />
        </ThemeProvider>
      </body>
    </html>
  );
}
