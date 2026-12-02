/**
 * Mutable, non-reactive scroll state shared between the DOM scroll layer
 * (Lenis + ScrollTrigger) and the WebGL render loop.
 *
 * Writing here never triggers a React render: the R3F `useFrame` loop reads it
 * every frame instead. That keeps scroll scrubbing off React's reconciler and
 * is the main reason the stage can hold 60fps.
 */
export interface ScrollState {
  /** Zone index plus progress through that zone, e.g. 2.4 = 40% through zone 3. */
  zoneFloat: number;
  /** Whole-document progress 0..1. */
  progress: number;
  /** Lenis velocity (px/frame), used for subtle motion blur-ish camera sway. */
  velocity: number;
}

export const scrollState: ScrollState = {
  zoneFloat: 0,
  progress: 0,
  velocity: 0,
};

export const clamp = (v: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, v));
