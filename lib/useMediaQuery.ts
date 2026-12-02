"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * SSR-safe media query hook. The server snapshot is `false`, so the first
 * client render matches the server and the real value arrives right after
 * hydration without a mismatch warning.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = (): boolean =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/** Touch-first / narrow devices get the battery-friendly stage profile. */
export const useIsLowPower = (): boolean =>
  useMediaQuery("(max-width: 767px), (pointer: coarse)");
