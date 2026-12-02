/**
 * Real photos of the Iron Forest interior, and where each one lives in the
 * 3D walkthrough. Source files are in /Images; the web-ready versions in
 * /public/gym were resized and cropped from them.
 *
 * Two kinds of use:
 *  - "matte": the full photo fills the view at a zone's resting camera shot
 *    and crossfades into the 3D model while the camera moves.
 *  - "texture": a cropped piece of a photo mapped onto a 3D surface
 *    (the terrarium, the gold sign, the front door mural).
 *
 * To add a photo for another zone, drop it in /public/gym and add a matte
 * entry with that zone's index. See docs/interior-map.svg for the shot list.
 */

export interface PhotoMatte {
  zone: number;
  src: string;
  /** width / height of the image. */
  aspect: number;
  alt: string;
}

export const PHOTO_MATTES: readonly PhotoMatte[] = [
  { zone: 0, src: "/gym/lounge.webp", aspect: 4 / 3, alt: "Lounge with hexagon lights and the Iron Forest sign" },
  { zone: 1, src: "/gym/floor.webp", aspect: 4 / 3, alt: "Main training floor" },
];

export const PHOTO_TEXTURES = {
  terrarium: { src: "/gym/terrarium.webp", aspect: 427 / 150 },
  sign: { src: "/gym/sign.webp", aspect: 270 / 133 },
  door: { src: "/gym/door.webp", aspect: 335 / 597 },
} as const;

/** Set to false to show the pure 3D model everywhere. */
export const USE_PHOTO_MATTES = true;
