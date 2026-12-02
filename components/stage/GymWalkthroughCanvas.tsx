"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { useIsLowPower } from "@/lib/useMediaQuery";
import { ZONES } from "@/lib/zones";

const StageCanvas = dynamic(() => import("./StageCanvas"), { ssr: false });

/**
 * Procedural CSS backdrops per zone. They paint instantly (before any JS),
 * act as the preloader backdrop, and are the full fallback when WebGL is
 * unavailable or crashes.
 */
const ZONE_BACKDROPS = [
  "linear-gradient(rgba(11,13,12,0.25), rgba(11,13,12,0.25)), url(/gym/lounge.webp) center / cover no-repeat, #0B0D0C",
  "linear-gradient(rgba(11,13,12,0.3), rgba(11,13,12,0.3)), url(/gym/floor.webp) center / cover no-repeat, #0B0D0C",
  "radial-gradient(ellipse 80% 55% at 60% 80%, rgba(30,77,59,0.75), transparent 70%), radial-gradient(ellipse 50% 40% at 20% 20%, rgba(70,196,143,0.18), transparent 70%), #0B0D0C",
  "radial-gradient(ellipse 50% 50% at 25% 55%, rgba(255,160,90,0.22), transparent 70%), radial-gradient(ellipse 45% 45% at 78% 60%, rgba(95,200,215,0.18), transparent 70%), #0d0b0a",
  "radial-gradient(circle at 50% 50%, transparent 20%, #0B0D0C 60%), url(/gym/door.webp) center / auto 80% no-repeat, radial-gradient(circle at 50% 45%, rgba(232,93,4,0.42) 0%, transparent 55%), #0B0D0C",
];

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

class StageErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function GymWalkthroughCanvas() {
  const { activeZone, reducedMotion } = useScrollEngine();
  const lowPower = useIsLowPower();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);

  // Reduced motion: the camera cuts between zones behind a short fade.
  const [snapZone, setSnapZone] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    setWebgl(hasWebGL());
  }, []);

  useEffect(() => {
    if (!reducedMotion || activeZone === snapZone) return;
    setFading(true);
    const id = window.setTimeout(() => {
      setSnapZone(activeZone);
      setFading(false);
    }, 280);
    return () => window.clearTimeout(id);
  }, [activeZone, reducedMotion, snapZone]);

  const showCanvas = webgl === true;
  const backdropZone = reducedMotion ? snapZone : activeZone;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* CSS backdrops: instant first paint and WebGL fallback. */}
      {ZONE_BACKDROPS.map((bg, i) => (
        <div
          key={ZONES[i]?.id ?? i}
          className="absolute inset-0 transition-opacity duration-700 ease-out"
          style={{ background: bg, opacity: backdropZone === i ? 1 : 0 }}
        />
      ))}

      {showCanvas && (
        <div
          className="absolute inset-0 transition-opacity duration-[1200ms] ease-out"
          style={{ opacity: ready ? 1 : 0 }}
        >
          <StageErrorBoundary onError={() => setWebgl(false)}>
            <StageCanvas
              snapZone={reducedMotion ? snapZone : null}
              lowPower={lowPower}
              onReady={() => setReady(true)}
            />
          </StageErrorBoundary>
        </div>
      )}

      {/* Reduced-motion crossfade veil. */}
      <div
        className="absolute inset-0 bg-charcoal transition-opacity duration-300"
        style={{ opacity: fading ? 1 : 0 }}
      />

      {/* Legibility scrims: vignette + left/bottom gradients behind copy. */}
      <div className="stage-vignette absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/25 to-transparent md:via-charcoal/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/80 to-transparent" />

      {/* Preloader: a thin forge bar, visible only until the first lit frame. */}
      {showCanvas && (
        <div
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-500"
          style={{ opacity: ready ? 0 : 1 }}
        >
          <div className="h-px w-40 overflow-hidden bg-bone/15">
            <div className="preloader-bar h-full w-1/3 bg-ember" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60">
            Lighting the floor
          </span>
        </div>
      )}
    </div>
  );
}
