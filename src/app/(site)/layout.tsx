import type { ReactNode } from "react";
import { FragmentNavigation } from "@/components/site/fragment-navigation";
import { NetworkStatus } from "@/components/site/network-status";
import { SiteCallToAction } from "@/components/site/site-call-to-action";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

import { SmoothScroll } from "@/components/site/site-preferences";
import { headerGroups } from "@/data/registry/navigation-registry";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div id="site-top" className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>
      <NetworkStatus />
      <SmoothScroll />
      <FragmentNavigation />
      <SiteHeader groups={headerGroups} />
      <main
        id="content"
        tabIndex={-1}
        className="min-w-0 flex-1 scroll-mt-20 outline-none"
      >
        {children}
      </main>
      <SiteCallToAction />
      <SiteFooter />
    </div>
  );
}
