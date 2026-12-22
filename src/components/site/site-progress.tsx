"use client";

import { useEffect, useRef } from "react";

/** Visual reading progress, independent of consent and without React scroll renders. */
export function SiteProgress() {
  const indicator = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.querySelector("main");
    const el = indicator.current;
    if (!main || !el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = main.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - window.innerHeight);
      const fraction = Math.max(
        0,
        Math.min(
          1,
          (window.scrollY - (bounds.top + window.scrollY)) / distance,
        ),
      );
      el.style.transform = `scaleX(${fraction})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(main);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={indicator}
      style={{ transform: "scaleX(0)" }}
      aria-hidden
      className="pointer-events-none absolute -bottom-px inset-x-0 h-0.5 origin-left bg-foreground/60"
    />
  );
}
