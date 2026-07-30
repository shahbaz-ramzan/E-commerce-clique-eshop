"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";

const NAV_OFFSET = 96;

type ScrollToTarget = string | number | HTMLElement;

interface SmoothScrollContextValue {
  scrollTo: (target: ScrollToTarget, options?: { offset?: number }) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (target) => {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el instanceof Element) el.scrollIntoView({ behavior: "smooth" });
  },
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function resolveHash(lenis: Lenis | null) {
  if (!window.location.hash) return;
  const target = document.querySelector(window.location.hash);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target as HTMLElement, { offset: -NAV_OFFSET });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const id = requestAnimationFrame(() => resolveHash(null));
      return () => cancelAnimationFrame(id);
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let frameId: number;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    // Smoothly resolve any #hash in the URL once Lenis is ready — handles both
    // a hard navigation with a hash and a same-page hash Link click.
    const hashId = requestAnimationFrame(() => resolveHash(lenis));

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(hashId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  function scrollTo(target: ScrollToTarget, options?: { offset?: number }) {
    const offset = options?.offset ?? -NAV_OFFSET;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as string | HTMLElement, { offset });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el instanceof Element) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return <SmoothScrollContext.Provider value={{ scrollTo }}>{children}</SmoothScrollContext.Provider>;
}
