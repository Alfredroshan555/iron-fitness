"use client";

import { Instance, Instances, useTexture } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { PHOTO_TEXTURES } from "@/lib/gymPhotos";
import type { GymMaterials } from "./useGymMaterials";

type Vec3 = [number, number, number];
interface Xform {
  position: Vec3;
  rotation?: Vec3;
  scale?: Vec3;
  color?: string;
}

const HALF_PI = Math.PI / 2;
const ALONG_X: Vec3 = [0, 0, HALF_PI];

/* ------------------------------------------------------------------ */
/* Shell: floor, walls, pillars, ceiling light bars                    */
/* ------------------------------------------------------------------ */

function Shell({ m }: { m: GymMaterials }) {
  const pillars = useMemo<Xform[]>(() => {
    const out: Xform[] = [];
    for (let z = 0; z >= -64; z -= 8) {
      out.push({ position: [-9.6, 3.5, z] }, { position: [9.6, 3.5, z] });
    }
    return out;
  }, []);

  const lightBars = useMemo<Xform[]>(() => {
    const out: Xform[] = [];
    for (let z = 1; z >= -34; z -= 4.5) {
      out.push({ position: [-3.6, 6.85, z] }, { position: [3.6, 6.85, z] });
    }
    return out;
  }, []);

  return (
    <group>
      <mesh material={m.floor} rotation={[-HALF_PI, 0, 0]} position={[0, 0, -25]}>
        <planeGeometry args={[40, 100]} />
      </mesh>
      <mesh material={m.ceiling} rotation={[HALF_PI, 0, 0]} position={[0, 7, -31]}>
        <planeGeometry args={[20, 70]} />
      </mesh>
      <mesh material={m.wall} position={[-10, 3.5, -31]} rotation={[0, HALF_PI, 0]}>
        <planeGeometry args={[70, 7]} />
      </mesh>
      <mesh material={m.wall} position={[10, 3.5, -31]} rotation={[0, -HALF_PI, 0]}>
        <planeGeometry args={[70, 7]} />
      </mesh>
      <mesh material={m.wall} position={[0, 3.5, -66]}>
        <planeGeometry args={[20, 7]} />
      </mesh>

      <Instances material={m.blackSteel} limit={pillars.length}>
        <boxGeometry args={[0.5, 7, 0.5]} />
        {pillars.map((p, i) => (
          <Instance key={i} position={p.position} />
        ))}
      </Instances>

      <Instances material={m.glowWhite} limit={lightBars.length}>
        <boxGeometry args={[0.12, 0.05, 2.6]} />
        {lightBars.map((p, i) => (
          <Instance key={i} position={p.position} />
        ))}
      </Instances>

      {/* Exposed I-beams across the ceiling */}
      <Instances material={m.steel} limit={10}>
        <boxGeometry args={[20, 0.35, 0.2]} />
        {Array.from({ length: 10 }, (_, i) => (
          <Instance key={i} position={[0, 6.8, 2 - i * 7]} />
        ))}
      </Instances>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Hexagon LED clusters, as on the real ceiling                         */
/* ------------------------------------------------------------------ */

function HexCluster({ m, position, rings = 2, size = 0.55 }: { m: GymMaterials; position: Vec3; rings?: number; size?: number }) {
  const cells = useMemo<Vec3[]>(() => {
    const out: Vec3[] = [];
    const w = size * Math.sqrt(3);
    for (let q = -rings; q <= rings; q++) {
      for (let r = Math.max(-rings, -q - rings); r <= Math.min(rings, -q + rings); r++) {
        out.push([w * (q + r / 2), 0, size * 1.5 * r]);
      }
    }
    return out;
  }, [rings, size]);

  return (
    <group position={position}>
      <Instances material={m.glowWhite} limit={cells.length}>
        {/* A torus with 6 tubular segments is a hexagon outline. */}
        <torusGeometry args={[size, 0.022, 3, 6]} />
        {cells.map((c, i) => (
          <Instance key={i} position={c} rotation={[HALF_PI, 0, Math.PI / 6]} />
        ))}
      </Instances>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Zone 1 — Lounge: moss wall, gold sign, terrarium, velvet sofas       */
/* ------------------------------------------------------------------ */

function Lounge({ m }: { m: GymMaterials }) {
  const [terrarium, sign] = useTexture([PHOTO_TEXTURES.terrarium.src, PHOTO_TEXTURES.sign.src]);
  useMemo(() => {
    for (const t of [terrarium, sign]) {
      if (t) t.colorSpace = THREE.SRGBColorSpace;
    }
  }, [terrarium, sign]);

  const signW = 2.3;
  const tankW = 4.4;

  return (
    <group position={[-5.25, 0, 2]}>
      {/* Feature wall */}
      <mesh material={m.moss} position={[0, 2.6, 0]}>
        <boxGeometry args={[7.5, 5.2, 0.4]} />
      </mesh>
      <mesh position={[0, 3.75, 0.21]}>
        <planeGeometry args={[signW, signW / PHOTO_TEXTURES.sign.aspect]} />
        <meshBasicMaterial map={sign} toneMapped={false} />
      </mesh>
      {/* Terrarium inset, lit from inside */}
      <mesh material={m.blackSteel} position={[0, 1.45, 0.2]}>
        <boxGeometry args={[tankW + 0.12, tankW / PHOTO_TEXTURES.terrarium.aspect + 0.12, 0.05]} />
      </mesh>
      <mesh position={[0, 1.45, 0.235]}>
        <planeGeometry args={[tankW, tankW / PHOTO_TEXTURES.terrarium.aspect]} />
        <meshBasicMaterial map={terrarium} toneMapped={false} />
      </mesh>

      {/* Green velvet sofas */}
      {[-2.4, 0, 2.4].map((x) => (
        <group key={x} position={[x, 0, 2.1]}>
          <mesh material={m.velvet} position={[0, 0.25, 0]}>
            <boxGeometry args={[1.9, 0.42, 0.85]} />
          </mesh>
          <mesh material={m.velvet} position={[0, 0.62, -0.36]}>
            <boxGeometry args={[1.9, 0.5, 0.16]} />
          </mesh>
        </group>
      ))}
      {/* Log-slice side tables */}
      {[-1.2, 1.2].map((x) => (
        <mesh key={x} material={m.platform} position={[x, 0.22, 3.1]}>
          <cylinderGeometry args={[0.25, 0.25, 0.44, 14]} />
        </mesh>
      ))}
      {/* Plants at the edge of the lounge */}
      {[-3.4, 3.3].map((x) => (
        <group key={x} position={[x, 0, 0.55]} scale={0.8}>
          <mesh material={m.blackSteel} position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.3, 0.25, 0.7, 12]} />
          </mesh>
          <mesh material={m.foliage} position={[0, 1.3, 0]}>
            <coneGeometry args={[0.5, 1.4, 7]} />
          </mesh>
        </group>
      ))}

      <HexCluster m={m} position={[0, 6.85, 3]} rings={2} size={0.55} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Zone 2 — Iron Floor: racks, barbells, plates, dumbbells             */
/* ------------------------------------------------------------------ */

const PLATE_COLORS = ["#f2c200", "#1a1d1b", "#f2c200", "#2a2f2c", "#f2c200"];

function IronFloor({ m }: { m: GymMaterials }) {
  const data = useMemo(() => {
    const uprights: Xform[] = [];
    const crossbars: Xform[] = [];
    const bars: Xform[] = [];
    const plates: Xform[] = [];
    const platforms: Xform[] = [];
    const dbHeads: Xform[] = [];
    const dbHandles: Xform[] = [];

    const rackZ = [-2, -6, -10, -14];
    rackZ.forEach((z, zi) => {
      [-5, 5].forEach((x, xi) => {
        platforms.push({ position: [x, 0.03, z] });
        for (const dx of [-0.65, 0.65]) {
          for (const dz of [-0.55, 0.55]) {
            uprights.push({ position: [x + dx, 1.3, z + dz] });
          }
          crossbars.push({ position: [x + dx, 2.58, z], scale: [1, 1, 1] });
        }
        // Barbell racked on the J-hooks, facing the aisle.
        const barX = x;
        const barZ = z + 0.62;
        bars.push({ position: [barX, 1.35, barZ], rotation: ALONG_X });
        const color = PLATE_COLORS[(zi + xi * 2) % PLATE_COLORS.length] ?? "#1f5fa8";
        for (const side of [-1, 1]) {
          plates.push({
            position: [barX + side * 0.92, 1.35, barZ],
            rotation: ALONG_X,
            color,
          });
          plates.push({
            position: [barX + side * 0.99, 1.35, barZ],
            rotation: ALONG_X,
            scale: [0.78, 1, 0.78],
            color: "#202422",
          });
        }
      });
    });

    // Deadlift bar loaded on the centre platform.
    platforms.push({ position: [0, 0.03, -8], scale: [1.3, 1, 1] });
    bars.push({ position: [0, 0.23, -8], rotation: ALONG_X });
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        plates.push({
          position: [side * (0.9 + i * 0.07), 0.23, -8],
          rotation: ALONG_X,
          color: i === 0 ? "#f2c200" : "#1a1d1b",
        });
      }
    }

    // Dumbbell rack along the left wall: two tiers.
    for (let i = 0; i < 12; i++) {
      for (let tier = 0; tier < 2; tier++) {
        const z = -1.5 - i * 0.62;
        const y = 0.62 + tier * 0.42;
        const x = -8.3 + tier * 0.25;
        const s = 0.8 + (i / 12) * 0.5;
        dbHandles.push({ position: [x, y, z], rotation: [HALF_PI, 0, 0] });
        dbHeads.push({ position: [x, y, z - 0.17 * s], rotation: [HALF_PI, 0, 0], scale: [s, 1, s] });
        dbHeads.push({ position: [x, y, z + 0.17 * s], rotation: [HALF_PI, 0, 0], scale: [s, 1, s] });
      }
    }

    return { uprights, crossbars, bars, plates, platforms, dbHeads, dbHandles };
  }, []);

  return (
    <group>
      <Instances material={m.platform} limit={data.platforms.length}>
        <boxGeometry args={[2.6, 0.06, 2.4]} />
        {data.platforms.map((p, i) => (
          <Instance key={i} position={p.position} scale={p.scale} />
        ))}
      </Instances>

      <Instances material={m.blackSteel} limit={data.uprights.length}>
        <boxGeometry args={[0.09, 2.6, 0.09]} />
        {data.uprights.map((p, i) => (
          <Instance key={i} position={p.position} />
        ))}
      </Instances>

      <Instances material={m.yellow} limit={data.crossbars.length}>
        <boxGeometry args={[0.09, 0.09, 1.2]} />
        {data.crossbars.map((p, i) => (
          <Instance key={i} position={p.position} />
        ))}
      </Instances>

      <Instances material={m.chrome} limit={data.bars.length}>
        <cylinderGeometry args={[0.022, 0.022, 2.2, 10]} />
        {data.bars.map((p, i) => (
          <Instance key={i} position={p.position} rotation={p.rotation} />
        ))}
      </Instances>

      <Instances material={m.rubber} limit={data.plates.length}>
        <cylinderGeometry args={[0.225, 0.225, 0.055, 28]} />
        {data.plates.map((p, i) => (
          <Instance key={i} position={p.position} rotation={p.rotation} scale={p.scale} color={p.color} />
        ))}
      </Instances>

      {/* Dumbbell rack frame */}
      <mesh material={m.steel} position={[-8.2, 0.5, -5]}>
        <boxGeometry args={[0.7, 0.06, 8]} />
      </mesh>
      <mesh material={m.steel} position={[-8.05, 0.92, -5]}>
        <boxGeometry args={[0.7, 0.06, 8]} />
      </mesh>
      <Instances material={m.blackSteel} limit={data.dbHeads.length}>
        <cylinderGeometry args={[0.075, 0.075, 0.1, 8]} />
        {data.dbHeads.map((p, i) => (
          <Instance key={i} position={p.position} rotation={p.rotation} scale={p.scale} />
        ))}
      </Instances>
      <Instances material={m.chrome} limit={data.dbHandles.length}>
        <cylinderGeometry args={[0.018, 0.018, 0.28, 6]} />
        {data.dbHandles.map((p, i) => (
          <Instance key={i} position={p.position} rotation={p.rotation} />
        ))}
      </Instances>

      {/* Teal LED pillar */}
      <mesh material={m.ledPillar} position={[1.4, 2.6, -4.5]}>
        <boxGeometry args={[0.8, 5.2, 0.8]} />
      </mesh>

      {/* Yellow ceiling truss over the plate-loaded side */}
      <Instances material={m.yellow} limit={14}>
        <boxGeometry args={[0.08, 0.08, 16]} />
        {[3.5, 5.5, 7.5].map((x, i) => (
          <Instance key={`l${i}`} position={[x, 6.3, -8]} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <Instance key={`c${i}`} position={[5.5, 6.3, -1 - i * 2]} rotation={[0, HALF_PI, 0]} scale={[1, 1, 0.3]} />
        ))}
      </Instances>

      {/* Rope pendant lights */}
      {[[2.6, -2.5], [-1.8, -7], [2.4, -11]].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x ?? 0, 0, z ?? 0]}>
          <mesh material={m.blackSteel} position={[0, 6.1, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.6, 4]} />
          </mesh>
          <mesh material={m.glowRope} position={[0, 5.15, 0]}>
            <capsuleGeometry args={[0.05, 0.35, 4, 8]} />
          </mesh>
        </group>
      ))}

      <HexCluster m={m} position={[-2, 6.85, -9]} rings={1} size={0.55} />
      <HexCluster m={m} position={[0, 6.85, -27]} rings={1} size={0.55} />

      {/* Mirror strip on the right wall */}
      <mesh position={[9.85, 2.2, -8]} rotation={[0, -HALF_PI, 0]} material={m.chrome}>
        <planeGeometry args={[14, 2.6]} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Zone 3 — Conditioning turf: sled track, sleds, boxes, ropes          */
/* ------------------------------------------------------------------ */

function Sled({ m, position }: { m: GymMaterials; position: Vec3 }) {
  return (
    <group position={position}>
      <mesh material={m.blackSteel} position={[0, 0.06, 0]}>
        <boxGeometry args={[0.9, 0.08, 1.2]} />
      </mesh>
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} material={m.steel} position={[x, 0.75, -0.35]} rotation={[-0.35, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.4, 8]} />
        </mesh>
      ))}
      <mesh material={m.chrome} position={[0, 0.35, 0.25]}>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
      </mesh>
      <mesh material={m.rubber} position={[0, 0.2, 0.25]} rotation={[HALF_PI, 0, 0]}>
        <cylinderGeometry args={[0.23, 0.23, 0.06, 24]} />
      </mesh>
    </group>
  );
}

function Turf({ m }: { m: GymMaterials }) {
  const ropes = useMemo(() => {
    const make = (offset: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        pts.push(new THREE.Vector3(6.6 - t * 1.2 + offset, 0.06 + Math.sin(t * Math.PI * 3) * 0.05, -33 + t * 7));
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.035, 6, false);
    };
    return [make(0), make(0.35)];
  }, []);
  useEffect(() => () => ropes.forEach((g) => g.dispose()), [ropes]);

  const boxes = useMemo<Xform[]>(
    () => [
      { position: [6.8, 0.3, -21], scale: [1, 1, 1] },
      { position: [6.8, 0.9, -21.1], scale: [0.85, 0.8, 0.85] },
      { position: [7.9, 0.25, -22.4], scale: [0.9, 0.85, 0.9] },
      { position: [5.8, 0.25, -23.5], scale: [0.8, 0.85, 0.8] },
    ],
    [],
  );

  const kettlebells = useMemo<Xform[]>(
    () => Array.from({ length: 9 }, (_, i) => ({ position: [-6.4, 0.16, -20 - i * 0.7] as Vec3, scale: [1 + i * 0.05, 1 + i * 0.05, 1 + i * 0.05] as Vec3 })),
    [],
  );

  return (
    <group>
      <mesh material={m.turf} rotation={[-HALF_PI, 0, 0]} position={[0, 0.012, -27]}>
        <planeGeometry args={[6, 18]} />
      </mesh>
      {/* Lane lines */}
      {[-3, 0, 3].map((x) => (
        <mesh key={x} material={m.glowWhite} rotation={[-HALF_PI, 0, 0]} position={[x, 0.016, -27]}>
          <planeGeometry args={[0.06, 18]} />
        </mesh>
      ))}
      <Sled m={m} position={[-1.5, 0, -23]} />
      <Sled m={m} position={[1.5, 0, -29]} />

      <Instances material={m.platform} limit={boxes.length}>
        <boxGeometry args={[0.75, 0.6, 0.9]} />
        {boxes.map((b, i) => (
          <Instance key={i} position={b.position} scale={b.scale} />
        ))}
      </Instances>

      <Instances material={m.blackSteel} limit={kettlebells.length}>
        <sphereGeometry args={[0.16, 14, 10]} />
        {kettlebells.map((k, i) => (
          <Instance key={i} position={k.position} scale={k.scale} />
        ))}
      </Instances>
      <Instances material={m.blackSteel} limit={kettlebells.length}>
        <torusGeometry args={[0.09, 0.02, 6, 14]} />
        {kettlebells.map((k, i) => (
          <Instance key={i} position={[k.position[0], 0.36, k.position[2]]} scale={k.scale} />
        ))}
      </Instances>

      {ropes.map((g, i) => (
        <mesh key={i} geometry={g} material={m.rubber} />
      ))}
      <mesh material={m.steel} position={[6.6, 0.4, -33.2]}>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
      </mesh>

      {/* Emerald accent strip along the turf edge */}
      <mesh material={m.glowEmerald} position={[0, 0.03, -36.05]}>
        <boxGeometry args={[6, 0.04, 0.06]} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Zone 4 — Recovery: sauna cabin, cold plunge tubs, mobility mats      */
/* ------------------------------------------------------------------ */

function Recovery({ m }: { m: GymMaterials }) {
  return (
    <group>
      {/* Sauna cabin */}
      <group position={[-5.6, 0, -43]}>
        <mesh material={m.sauna} position={[0, 1.5, 0]}>
          <boxGeometry args={[3.6, 3, 4]} />
        </mesh>
        <mesh material={m.glowWarm} position={[1.81, 1.5, 0.4]} rotation={[0, HALF_PI, 0]}>
          <planeGeometry args={[1.6, 2.2]} />
        </mesh>
        <mesh material={m.blackSteel} position={[1.82, 1.5, 0.4]} rotation={[0, HALF_PI, 0]}>
          <planeGeometry args={[1.75, 0.05]} />
        </mesh>
      </group>

      {/* Cold plunge tubs */}
      {[-41.5, -45.5].map((z) => (
        <group key={z} position={[4.6, 0, z]}>
          <mesh material={m.steel} position={[0, 0.45, 0]}>
            <cylinderGeometry args={[1.05, 1.05, 0.9, 40, 1, true]} />
          </mesh>
          <mesh material={m.water} position={[0, 0.78, 0]} rotation={[-HALF_PI, 0, 0]}>
            <circleGeometry args={[1.0, 40]} />
          </mesh>
          <mesh material={m.glowTeal} position={[0, 0.9, 0]} rotation={[HALF_PI, 0, 0]}>
            <torusGeometry args={[1.05, 0.025, 6, 48]} />
          </mesh>
        </group>
      ))}

      {/* Mobility lounge mats */}
      {[-1.4, 0, 1.4].map((x) => (
        <mesh key={x} material={m.mat} position={[x, 0.025, -48.5]}>
          <boxGeometry args={[1.1, 0.05, 2]} />
        </mesh>
      ))}

      {/* Living wall of foliage behind the lounge */}
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} material={m.foliage} position={[-9, 1.2 + (i % 2) * 0.5, -45 - i * 1.1]}>
          <icosahedronGeometry args={[0.6, 0]} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Zone 5 — Join: the real Iron Forest door, framed in ember light      */
/* ------------------------------------------------------------------ */

function ForgeDoor({ m }: { m: GymMaterials }) {
  const mural = useTexture(PHOTO_TEXTURES.door.src);
  useMemo(() => {
    mural.colorSpace = THREE.SRGBColorSpace;
  }, [mural]);
  const h = 4;
  const w = h * PHOTO_TEXTURES.door.aspect;

  return (
    <group position={[0, 0, -60]}>
      <mesh material={m.moss} position={[0, 3.5, -0.25]}>
        <boxGeometry args={[12, 7, 0.4]} />
      </mesh>
      <mesh position={[0, h / 2 + 0.05, 0]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={mural} toneMapped={false} />
      </mesh>
      {/* Steel frame */}
      {[-1, 1].map((side) => (
        <mesh key={side} material={m.steel} position={[side * (w / 2 + 0.1), h / 2 + 0.1, 0.05]}>
          <boxGeometry args={[0.2, h + 0.2, 0.3]} />
        </mesh>
      ))}
      <mesh material={m.steel} position={[0, h + 0.15, 0.05]}>
        <boxGeometry args={[w + 0.4, 0.2, 0.3]} />
      </mesh>
      {/* Ember light frame */}
      {[-1, 1].map((side) => (
        <mesh key={side} material={m.glowAmber} position={[side * (w / 2 + 0.45), h / 2 + 0.2, 0.05]}>
          <boxGeometry args={[0.05, h + 0.5, 0.05]} />
        </mesh>
      ))}
      <mesh material={m.glowAmber} position={[0, h + 0.5, 0.05]}>
        <boxGeometry args={[w + 0.95, 0.05, 0.05]} />
      </mesh>
      <mesh material={m.glowAmber} position={[0, 0.02, 1.6]} rotation={[-HALF_PI, 0, 0]}>
        <ringGeometry args={[1.5, 1.56, 6]} />
      </mesh>
      <HexCluster m={m} position={[0, 6.85, 1.5]} rings={1} size={0.6} />
    </group>
  );
}

export function GymSet({ m }: { m: GymMaterials }) {
  return (
    <>
      <Shell m={m} />
      <Lounge m={m} />
      <IronFloor m={m} />
      <Turf m={m} />
      <Recovery m={m} />
      <ForgeDoor m={m} />
    </>
  );
}
