export type ZoneId = "entrance" | "iron" | "conditioning" | "recovery" | "join";

export interface ZoneMeta {
  id: ZoneId;
  index: number;
  number: string;
  label: string;
  /** DOM id of the section that anchors this zone. */
  anchor: string;
}

export const ZONES: readonly ZoneMeta[] = [
  { id: "entrance", index: 0, number: "01", label: "Entrance", anchor: "zone-entrance" },
  { id: "iron", index: 1, number: "02", label: "Iron Floor", anchor: "zone-iron" },
  { id: "conditioning", index: 2, number: "03", label: "Turf", anchor: "zone-conditioning" },
  { id: "recovery", index: 3, number: "04", label: "Recovery", anchor: "zone-recovery" },
  { id: "join", index: 4, number: "05", label: "Join", anchor: "zone-join" },
] as const;

export const ZONE_COUNT = ZONES.length;
