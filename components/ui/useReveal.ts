"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const FULL_MOTION = "(prefers-reduced-motion: no-preference)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const DESKTOP = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

/**
 * Scroll motion for everything inside `scope`:
 *
 * - `[data-reveal]` fades and rises 28px once, when it enters the viewport.
 * - `[data-reveal-group]` does the same for its direct children, 100ms apart.
 * - `[data-parallax]` (desktop only) drifts a photo a few percent while it
 *   crosses the viewport. The image is oversized by its container's CSS.
 *
 * Content is visible in the server HTML, so nothing is lost without JS. It is
 * hidden in a layout effect before first paint and revealed on scroll. With
 * reduced motion, reveals become a short opacity fade and parallax is off.
 * `gsap.matchMedia` reverts every tween and trigger on unmount.
 */
export function useReveal(scope: RefObject<HTMLElement | null>): void {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);

    const reveal = (y: number, duration: number) => {
      const once = { start: "top 88%", once: true } as const;

      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration,
            delay: Number(el.dataset.revealDelay ?? 0),
            ease: "expo.out",
            scrollTrigger: { trigger: el, ...once },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]", root).forEach((group) => {
        gsap.fromTo(
          group.children,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: group, ...once },
          },
        );
      });
    };

    mm.add(FULL_MOTION, () => reveal(28, 0.9));
    mm.add(REDUCED, () => reveal(0, 0.4));

    mm.add(DESKTOP, () => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((el) => {
        const amount = Number(el.dataset.parallax || 6);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, [scope]);
}
