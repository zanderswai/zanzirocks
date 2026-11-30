/** Format decimal lat/lng as a compact DMS-style string, e.g. "6°10′S 39°12′E". */
export function formatCoords([lat, lng]: [number, number]): string {
  const fmt = (v: number, pos: string, neg: string) => {
    const a = Math.abs(v);
    const d = Math.floor(a);
    const m = Math.round((a - d) * 60);
    return `${d}°${String(m).padStart(2, "0")}′${v < 0 ? neg : pos}`;
  };
  return `${fmt(lat, "N", "S")} ${fmt(lng, "E", "W")}`;
}

/** Approximate coordinates for each place the site sells trips to. */
export const PLACE_COORDS: Record<string, [number, number]> = {
  zanzibar: [-6.165, 39.202],
  nyerere: [-7.77, 38.2],
  serengeti: [-2.43, 34.82],
  ngorongoro: [-3.18, 35.59],
  tarangire: [-3.85, 36.0],
  "lake-manyara": [-3.5, 35.83],
  mafia: [-7.92, 39.67],
  arusha: [-3.37, 36.68],
};
