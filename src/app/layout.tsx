import "lenis/dist/lenis.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import { cacheLife } from "next/cache";
import { Geist_Mono, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { SiteAnalytics } from "@/components/site/site-analytics";
import { SiteThemeProvider } from "@/components/site/site-preferences";
import { baseMetadata } from "@/config/metadata";
import { baseViewport } from "@/data/registry/site";
import { getAnalyticsConfig } from "@/lib/analytics/config";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = baseViewport;

async function getPublicAnalyticsConfig() {
  "use cache";
  cacheLife("max");
  return getAnalyticsConfig();
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn(inter.variable, geistMono.variable)}
    >
      <body className="relative isolate font-sans">
        <SiteThemeProvider>
          <SiteAnalytics config={await getPublicAnalyticsConfig()}>
            {children}
          </SiteAnalytics>
        </SiteThemeProvider>
      </body>
    </html>
  );
}
