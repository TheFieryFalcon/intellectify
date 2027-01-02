/**
 * Picture frames (SPEC §13.8): simple geometry around the round profile picture, drawn in the student's
 * color. Paths share a 100 × 100 box centered on 0,0, where the picture is a circle of radius PICTURE_R.
 * The keys are the patterns the content build allows for a pictureFrame.
 */
export const PICTURE_R = 36;

export interface FrameArt {
  /** The ground behind the picture, in the surface color, so the frame reads on any banner. */
  base: string;
  /** Stroked parts, with their width. */
  lines: { d: string; width: number }[];
  /** Filled part. */
  fill?: string;
  /** Turns slowly (still with reduced motion). */
  spin?: boolean;
}

const at = (r: number, turn: number) => `${(r * Math.sin(turn * 2 * Math.PI)).toFixed(2)} ${(-r * Math.cos(turn * 2 * Math.PI)).toFixed(2)}`;
const polygon = (n: number, r: (i: number) => number) => `M${Array.from({ length: n }, (_, i) => at(r(i), i / n)).join(" L")} Z`;
const circle = (r: number, cx = 0, cy = 0) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
const ticks = (n: number, from: number, to: (i: number) => number) => Array.from({ length: n }, (_, i) => `M${at(from, i / n)} L${at(to(i), i / n)}`).join(" ");
const dot = (r: number, orbit: number, turn: number) => {
  const [x, y] = at(orbit, turn).split(" ").map(Number) as [number, number];
  return circle(r, x, y);
};
/** A circle whose edge ripples in `n` lobes. */
const scallop = (n: number, r: number, depth: number) => polygon(n * 12, (i) => r + depth * Math.cos((i / 12) * 2 * Math.PI));

export const PICTURE_FRAMES: Record<string, FrameArt> = {
  ring: { base: circle(47), lines: [{ d: circle(44), width: 3 }, { d: circle(39), width: 1 }] },
  ticks: { base: circle(49), lines: [{ d: ticks(60, 39, (i) => (i % 5 ? 42 : 46)), width: 1.2 }] },
  hexagon: { base: polygon(6, () => 49), lines: [{ d: polygon(6, () => 47), width: 3 }, { d: polygon(6, () => 42.5), width: 1 }] },
  scallop: { base: scallop(12, 45, 3), lines: [{ d: scallop(12, 44, 3), width: 2.5 }, { d: circle(38.5), width: 1 }] },
  star: { base: circle(41), lines: [], fill: `${polygon(32, (i) => (i % 2 ? 42 : 49))} ${circle(39)}` },
  satellites: { base: circle(48), lines: [{ d: circle(42.5), width: 1 }], fill: [dot(4, 42.5, 0), dot(2.8, 42.5, 0.4), dot(2, 42.5, 0.72)].join(" "), spin: true },
};
