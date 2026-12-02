"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import {
  createLedDotTexture,
  createMossTexture,
  createTurfTexture,
  createWoodFloorTexture,
  createWoodTexture,
} from "./textures";

export interface GymMaterials {
  floor: THREE.MeshStandardMaterial;
  wall: THREE.MeshStandardMaterial;
  ceiling: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  blackSteel: THREE.MeshStandardMaterial;
  chrome: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
  platform: THREE.MeshStandardMaterial;
  turf: THREE.MeshStandardMaterial;
  sauna: THREE.MeshStandardMaterial;
  water: THREE.MeshStandardMaterial;
  mat: THREE.MeshStandardMaterial;
  foliage: THREE.MeshStandardMaterial;
  glowAmber: THREE.MeshBasicMaterial;
  glowWhite: THREE.MeshBasicMaterial;
  glowEmerald: THREE.MeshBasicMaterial;
  glowTeal: THREE.MeshBasicMaterial;
  glowWarm: THREE.MeshBasicMaterial;
  glassForest: THREE.MeshBasicMaterial;
  moss: THREE.MeshStandardMaterial;
  velvet: THREE.MeshStandardMaterial;
  yellow: THREE.MeshStandardMaterial;
  ledPillar: THREE.MeshBasicMaterial;
  glowRope: THREE.MeshBasicMaterial;
}

/**
 * Every material in the stage is created once here and shared, so the scene
 * compiles a handful of shader programs instead of one per mesh, and all GPU
 * resources are released together on unmount.
 */
export function useGymMaterials(): GymMaterials {
  const materials = useMemo<GymMaterials>(() => {
    const woodFloor = createWoodFloorTexture();
    const moss = createMossTexture();
    const led = createLedDotTexture();
    const turf = createTurfTexture();
    const wood = createWoodTexture();
    const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
    const glow = (color: string) => new THREE.MeshBasicMaterial({ color, toneMapped: false });

    return {
      floor: std({ map: woodFloor, roughness: 0.42, metalness: 0.05, color: "#b9a596" }),
      wall: std({ color: "#161a18", roughness: 0.92, metalness: 0.05 }),
      ceiling: std({ color: "#0c0e0d", roughness: 1 }),
      steel: std({ color: "#3d4441", roughness: 0.38, metalness: 0.85 }),
      blackSteel: std({ color: "#141716", roughness: 0.5, metalness: 0.7 }),
      chrome: std({ color: "#c4cac7", roughness: 0.18, metalness: 1 }),
      rubber: std({ color: "#ffffff", roughness: 0.75, metalness: 0.05 }),
      platform: std({ color: "#3a2a1d", roughness: 0.8 }),
      turf: std({ map: turf, roughness: 1, metalness: 0 }),
      sauna: std({ map: wood, roughness: 0.85 }),
      water: std({
        color: "#0b3f48",
        emissive: "#1a8a9a",
        emissiveIntensity: 0.55,
        roughness: 0.08,
        metalness: 0.3,
      }),
      mat: std({ color: "#1d2421", roughness: 0.95 }),
      foliage: std({ color: "#1E4D3B", roughness: 0.8 }),
      glowAmber: glow("#ff7a1a"),
      glowWhite: glow("#f6efe2"),
      glowEmerald: glow("#46c48f"),
      glowTeal: glow("#6fd6e0"),
      glowWarm: glow("#ffb168"),
      glassForest: glow("#123a2b"),
      moss: std({ map: moss, roughness: 1 }),
      velvet: std({ color: "#14473c", roughness: 0.65, metalness: 0.05 }),
      yellow: std({ color: "#f2c200", roughness: 0.45, metalness: 0.4 }),
      ledPillar: new THREE.MeshBasicMaterial({ map: led, toneMapped: false }),
      glowRope: glow("#ffb45a"),
    };
  }, []);

  useEffect(
    () => () => {
      Object.values(materials).forEach((m: THREE.Material) => {
        if (m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshBasicMaterial) m.map?.dispose();
        m.dispose();
      });
    },
    [materials],
  );

  return materials;
}
