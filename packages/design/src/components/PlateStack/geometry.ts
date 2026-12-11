// The plate geometry of the mark (scripts/build-logos.py), scaled to a plate
// 100 units wide: a rhombus at the isometric slope of 1.63, with the plates
// beneath it showing only their lower faces as chevrons. The gap and the
// thickness keep the mark's proportions (11 and 26 against a half-width of 88).

export const SLOPE = 1.63;
export const HALF_W = 50;
export const HALF_H = HALF_W / SLOPE;
export const GAP = (11 / 88) * HALF_W;
export const THICK = (26 / 88) * HALF_W;

type Point = readonly [number, number];

// Two decimals, so the server and the browser print the same attribute.
function points(pts: Point[]): string {
  return pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

/** A rhombus centred on (cx, cy) with the given half-width; the half-height follows the slope. */
export function rhombus(cx: number, cy: number, halfW: number): string {
  const halfH = halfW / SLOPE;
  return points([
    [cx, cy - halfH],
    [cx + halfW, cy],
    [cx, cy + halfH],
    [cx - halfW, cy],
  ]);
}

/**
 * The visible lower faces of a plate under a rhombus centred on (cx, cy):
 * its upper edge runs `offset` below the rhombus's lower edges and it is
 * `thick` deep.
 */
export function chevron(cx: number, cy: number, halfW: number, offset: number, thick: number): string {
  const halfH = halfW / SLOPE;
  const up = offset;
  const lo = offset + thick;
  return points([
    [cx - halfW, cy + up],
    [cx, cy + halfH + up],
    [cx + halfW, cy + up],
    [cx + halfW, cy + lo],
    [cx, cy + halfH + lo],
    [cx - halfW, cy + lo],
  ]);
}

/** A small seeded generator (mulberry32): the same seed gives the same sequence on every render. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
