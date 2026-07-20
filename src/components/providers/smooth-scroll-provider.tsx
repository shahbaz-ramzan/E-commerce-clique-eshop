"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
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

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setReady(true);
      return;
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
    setReady(true);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Smoothly resolve any #hash in the URL once the page (and Lenis) is ready —
  // handles both a hard navigation with a hash and a same-page hash Link click.
  useEffect(() => {
    if (!ready) return;
    if (!window.location.hash) return;
    const id = requestAnimationFrame(() => {
      const target = document.querySelector(window.location.hash);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target as HTMLElement, { offset: -NAV_OFFSET });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [ready]);

  function scrollTo(target: ScrollToTarget, options?: { offset?: number }) {
    const offset = options?.offset ?? -NAV_OFFSET;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as any, { offset });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el instanceof Element) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return <SmoothScrollContext.Provider value={{ scrollTo }}>{children}</SmoothScrollContext.Provider>;
}
