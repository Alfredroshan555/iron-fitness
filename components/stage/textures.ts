import * as THREE from "three";

/**
 * Procedural textures generated on a 2D canvas at runtime: zero network
 * requests, a few KB of GPU memory, and nothing that can 404.
 */

function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finish(canvas: HTMLCanvasElement, repeatX: number, repeatY: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Artificial turf with fibre noise and a painted lane line down each edge. */
export function createTurfTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(42);

  ctx.fillStyle = "#1E4D3B";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 7000; i++) {
    const g = 60 + Math.floor(rand() * 60);
    ctx.fillStyle = `rgba(${Math.floor(g * 0.35)},${g},${Math.floor(g * 0.7)},0.35)`;
    ctx.fillRect(rand() * size, rand() * size, 1, 2 + rand() * 3);
  }
  // Yard marker across the tile.
  ctx.fillStyle = "rgba(244,244,242,0.75)";
  ctx.fillRect(0, size - 6, size, 4);

  return finish(canvas, 1, 9);
}

/** Vertical wooden slats for the sauna cabin. */
export function createWoodTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(3);

  const slats = 8;
  const w = size / slats;
  for (let i = 0; i < slats; i++) {
    const tone = 90 + Math.floor(rand() * 30);
    ctx.fillStyle = `rgb(${tone + 30},${tone - 20},${tone - 55})`;
    ctx.fillRect(i * w, 0, w, size);
    for (let g = 0; g < 18; g++) {
      ctx.fillStyle = `rgba(40,20,8,${0.08 + rand() * 0.12})`;
      ctx.fillRect(i * w + rand() * w, 0, 1, size);
    }
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(i * w, 0, 2, size);
  }
  return finish(canvas, 1, 1);
}

/** Warm hardwood planks, matched to the real Iron Forest floor. */
export function createWoodFloorTexture(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(19);

  const rows = 8;
  const h = size / rows;
  for (let r = 0; r < rows; r++) {
    const offset = rand() * size;
    for (let x = -offset; x < size; x += size / 2) {
      const tone = 0.8 + rand() * 0.35;
      ctx.fillStyle = `rgb(${Math.floor(138 * tone)},${Math.floor(84 * tone)},${Math.floor(48 * tone)})`;
      ctx.fillRect(x, r * h, size / 2, h);
      for (let g = 0; g < 14; g++) {
        ctx.fillStyle = `rgba(60,30,12,${0.06 + rand() * 0.1})`;
        ctx.fillRect(x, r * h + rand() * h, size / 2, 1);
      }
      ctx.fillStyle = "rgba(20,10,4,0.7)";
      ctx.fillRect(x, r * h, 2, h);
    }
    ctx.fillStyle = "rgba(20,10,4,0.6)";
    ctx.fillRect(0, r * h, size, 1.5);
  }
  return finish(canvas, 6, 30);
}

/** Dark preserved-moss wall behind the sign. */
export function createMossTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(23);
  ctx.fillStyle = "#1a1d17";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 5000; i++) {
    const g = 30 + Math.floor(rand() * 45);
    ctx.fillStyle = `rgba(${g - 8},${g + 4},${g - 12},0.55)`;
    ctx.beginPath();
    ctx.arc(rand() * size, rand() * size, 0.8 + rand() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(canvas, 4, 3);
}

/** Teal LED dot matrix, like the light pillar on the real floor. */
export function createLedDotTexture(): THREE.CanvasTexture {
  const w = 64;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finish(canvas, 1, 1);
  const rand = seeded(5);
  ctx.fillStyle = "#050807";
  ctx.fillRect(0, 0, w, h);
  for (let y = 4; y < h; y += 9) {
    for (let x = 4; x < w; x += 9) {
      if (rand() < 0.35 + (1 - y / h) * 0.3) continue;
      ctx.fillStyle = `rgba(70,${200 + Math.floor(rand() * 55)},${170 + Math.floor(rand() * 40)},${0.5 + rand() * 0.5})`;
      ctx.fillRect(x, y, 4, 4);
    }
  }
  return finish(canvas, 1, 1);
}
