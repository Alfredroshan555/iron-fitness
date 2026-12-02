"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  reducedMotion: boolean;
  /** Smoothly scroll to a section id and move focus to its heading. */
  scrollToSection: (id: string) => void;
  /** Pause / resume scrolling, e.g. while the booking drawer is open. */
  setScrollLocked: (locked: boolean) => void;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function useScrollEngine(): ScrollContextValue {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScrollEngine must be used inside <LenisProvider>");
  return ctx;
}

const NAV_OFFSET = -88;

/**
 * One scroll engine for the whole page.
 *
 * Lenis smooths wheel input only. Native scrolling stays in charge, so the
 * keyboard (Space, PageUp/Down, arrows, Tab) and screen readers behave as
 * normal, and touch keeps native momentum (`syncTouch: false`), so iOS Safari
 * and Android Chrome are never hijacked. Lenis runs on GSAP's ticker, so it and
 * ScrollTrigger share one rAF loop.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Fonts and images can change section heights after first layout.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    void document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const focusHeading = () =>
        el.querySelector<HTMLElement>("[data-heading]")?.focus({ preventScroll: true });

      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        lenis.scrollTo(el, {
          offset: NAV_OFFSET,
          duration: 1.2,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: focusHeading,
        });
      } else {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        focusHeading();
      }
      history.replaceState(null, "", `#${id}`);
    },
    [reducedMotion],
  );

  const setScrollLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (locked) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }, []);

  const value = useMemo<ScrollContextValue>(
    () => ({ reducedMotion, scrollToSection, setScrollLocked }),
    [reducedMotion, scrollToSection, setScrollLocked],
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}
