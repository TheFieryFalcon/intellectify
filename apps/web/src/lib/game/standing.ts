/** How much of a show a player's level earns them on their line-up card (docs/change-of-state.md §4.2). */
import { LEVEL_TIERS } from "@intellectify/engine";

const from = (key: string) => LEVEL_TIERS.findIndex((t) => t.key === key);
const rung = (tier: string) => Math.max(0, from(tier));
/** A struck rim around their picture. */
export const hasMedal = (tier: string): boolean => rung(tier) >= from("gold");
/** A picture over the top of the card. */
export const hasArt = (tier: string): boolean => rung(tier) >= from("diamond");
/** Everyone else's cards darken as theirs comes in. */
export const isGrand = (tier: string): boolean => rung(tier) >= from("ruby");
/** How wide their card is beside a plain one. */
export const cardWidth = (tier: string): number => 1 + Math.max(0, rung(tier) - from("platinum")) * 0.08;

const STEP = 1000;
/** Held on its own before the next. */
const GRAND = 900;
/** When each card comes in, in ms: the lowest level first, so the highest has the last word. */
export function arrivals(levels: { level: number; tier: { key: string } }[]): { at: number[]; end: number } {
  const at: number[] = [];
  let now = 300;
  for (const i of levels.map((_, i) => i).sort((a, b) => levels[a]!.level - levels[b]!.level || a - b)) {
    at[i] = now;
    now += STEP + (isGrand(levels[i]!.tier.key) ? GRAND : 0);
  }
  return { at, end: now + 4000 };
}
