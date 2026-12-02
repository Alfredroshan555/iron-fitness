"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useEffect, type RefObject } from "react";
import { useScrollEngine } from "@/components/providers/LenisProvider";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Scroll-triggered reveal for every `[data-reveal]` descendant of `scope`.
 *
 * Elements are visible in the server HTML (no FOUC, no CLS, readable without
 * JS). On the client they are hidden in a layout effect, before paint, and
 * revealed as they enter. Reduced motion gets a plain opacity fade.
 * `gsap.context` reverts every tween and ScrollTrigger on unmount.
 */
export function useReveal(scope: RefObject<HTMLElement | null>): void {
  const { reducedMotion } = useScrollEngine();

  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
      items.forEach((el) => {
        const delay = Number(el.dataset.revealDelay ?? 0);
        gsap.fromTo(
          el,
          reducedMotion ? { autoAlpha: 0 } : { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reducedMotion ? 0.4 : 1.1,
            delay,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [scope, reducedMotion]);
}
