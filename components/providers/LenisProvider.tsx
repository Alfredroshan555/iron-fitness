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
  useState,
  type ReactNode,
} from "react";
import { ZONES } from "@/lib/zones";
import { scrollState } from "@/lib/scrollState";
import { useReducedMotion } from "@/lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  activeZone: number;
  reducedMotion: boolean;
  scrollToZone: (index: number) => void;
  /** Pause / resume smooth scroll, e.g. while a modal is open. */
  setScrollLocked: (locked: boolean) => void;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function useScrollEngine(): ScrollContextValue {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScrollEngine must be used inside <LenisProvider>");
  return ctx;
}

/**
 * One scroll engine for the whole page.
 *
 * - Lenis smooths wheel input but leaves native scrolling in charge, so
 *   keyboard (Space, PageUp/Down, arrows, Tab focus) and screen readers work
 *   untouched. Touch uses native momentum (`syncTouch: false`), which avoids
 *   the iOS Safari / Android Chrome hijacking problems.
 * - Lenis is driven by GSAP's ticker, so ScrollTrigger and Lenis share one
 *   rAF loop and never drift by a frame.
 * - Per-zone ScrollTriggers write into `scrollState` (read by the WebGL loop)
 *   and update `activeZone` for the navigation.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [activeZone, setActiveZone] = useState(0);

  // Smooth scroll engine (skipped entirely for reduced motion).
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    const onScroll = (instance: Lenis) => {
      scrollState.velocity = instance.velocity;
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      scrollState.velocity = 0;
    };
  }, [reducedMotion]);

  // Zone tracking. Runs after children mount, so every [data-zone] exists.
  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    ZONES.forEach((zone) => {
      const el = document.getElementById(zone.anchor);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onUpdate: (self) => {
            scrollState.zoneFloat = zone.index + self.progress;
          },
          onToggle: (self) => {
            if (self.isActive) setActiveZone(zone.index);
          },
        }),
      );
    });

    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          scrollState.progress = self.progress;
        },
      }),
    );

    // Fonts can change section heights after first layout.
    const refresh = () => ScrollTrigger.refresh();
    void document.fonts.ready.then(refresh);

    return () => triggers.forEach((t) => t.kill());
  }, []);

  const scrollToZone = useCallback(
    (index: number) => {
      const zone = ZONES[index];
      if (!zone) return;
      const el = document.getElementById(zone.anchor);
      if (!el) return;

      const focusHeading = () => {
        const heading = el.querySelector<HTMLElement>("[data-zone-heading]");
        heading?.focus({ preventScroll: true });
      };

      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        lenis.scrollTo(el, {
          duration: 1.6,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: focusHeading,
        });
      } else {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        focusHeading();
      }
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
    () => ({ activeZone, reducedMotion, scrollToZone, setScrollLocked }),
    [activeZone, reducedMotion, scrollToZone, setScrollLocked],
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}
