"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function readFragment() {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return "";
  }
}

export function FragmentNavigation() {
  const pathname = usePathname();
  useEffect(() => {
    let frame = 0;
    let attempts = 0;
    function align() {
      if (window.location.pathname !== pathname) return;
      const id = readFragment();
      if (!id) return;
      const target = document.getElementById(id);
      if (target?.getClientRects().length) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
        return;
      }
      if (++attempts < 35) frame = requestAnimationFrame(align);
    }
    function navigate() {
      window.dispatchEvent(new Event("portfolio:fragment"));
      cancelAnimationFrame(frame);
      attempts = 0;
      frame = requestAnimationFrame(align);
    }
    navigate();
    window.addEventListener("hashchange", navigate);
    window.addEventListener("popstate", navigate);
    // Next's same-route fragment links update history without firing hashchange.
    function onLink(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const anchor =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (
        !(anchor instanceof HTMLAnchorElement) ||
        anchor.origin !== location.origin ||
        anchor.pathname !== location.pathname ||
        !anchor.hash
      )
        return;
      if (anchor.search !== location.search) return;
      event.preventDefault();
      if (anchor.hash === location.hash) navigate();
      else window.location.hash = anchor.hash;
    }
    document.addEventListener("click", onLink, true);
    return () => {
      document.removeEventListener("click", onLink, true);
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("popstate", navigate);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return null;
}
