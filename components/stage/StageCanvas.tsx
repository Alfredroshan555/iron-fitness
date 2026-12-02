"use client";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import * as THREE from "three";
import GymScene from "./GymScene";

export interface StageCanvasProps {
  snapZone: number | null;
  lowPower: boolean;
  onReady: () => void;
}

/**
 * The actual WebGL canvas. Loaded with `next/dynamic` + `ssr: false`, so
 * three.js and R3F never block the server render or First Contentful Paint.
 */
export default function StageCanvas({ snapZone, lowPower, onReady }: StageCanvasProps) {
  return (
    <Canvas
      // Desktop renders continuously for ambient dust and pointer parallax.
      // Touch devices and reduced motion render only when scroll changes.
      frameloop={lowPower || snapZone !== null ? "demand" : "always"}
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      camera={{ fov: lowPower ? 62 : 52, near: 0.1, far: 90, position: [0, 1.8, 13] }}
      gl={{
        antialias: !lowPower,
        powerPreference: "high-performance",
        alpha: false,
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      aria-hidden="true"
    >
      <AdaptiveDpr pixelated={false} />
      <Suspense fallback={null}>
        <GymScene snapZone={snapZone} lowPower={lowPower} />
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

/** Mounts only once every photo texture has loaded (it shares the Suspense boundary). */
function ReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    // Wait two frames so the first visible frame is fully lit.
    const id = requestAnimationFrame(() => requestAnimationFrame(onReady));
    return () => cancelAnimationFrame(id);
  }, [onReady]);
  return null;
}
