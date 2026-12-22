import "lenis/dist/lenis.css";
import "./globals.css";

import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { SiteThemeProvider } from "@/components/site/site-preferences";
import { publicIdentity } from "@/data/registry/identity";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: publicIdentity.name,
  alternates: {
    types: { "application/rss+xml": `${publicIdentity.siteUrl}/rss.xml` },
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn(inter.variable, geistMono.variable)}
    >
      <body className="relative isolate font-sans">
        <SiteThemeProvider>{children}</SiteThemeProvider>
      </body>
    </html>
  );
}
