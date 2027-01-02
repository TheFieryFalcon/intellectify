/**
 * Every cosmetic by slot (SPEC §13.8–13.9): shop items, Axiom cosmetics, era frames and titles, with the
 * condition a locked one shows ("Axiom Union, 500 k∴", "Machine Age set", "Achievement: Keystone").
 */
import { lemmasShort, STEP_COLORS, themeTokens, type CosmeticSlot, type CosmeticStyle, type EconomyConfig, type ThemeTokens } from "@intellectify/engine";
import type { TitleInfo } from "./titles.svelte";

export interface CosmeticEntry {
  id: string;
  slot: CosmeticSlot;
  name: string;
  description: string;
  price?: number;
  style?: CosmeticStyle;
  /** For items that can't be bought: how they're unlocked. */
  condition?: string;
}

export const SLOT_NAME: Record<CosmeticSlot, string> = {
  theme: "Color",
  keypad: "Keypad skin",
  celebration: "Celebration",
  banner: "Banner",
  nodeTheme: "Node theme",
  pictureFrame: "Picture frame",
  frame: "Name frame",
  title: "Title",
  lemmaIcon: "Lemma icon",
  nameOrnament: "Name ornament",
};

export function catalogue(cfg: EconomyConfig, titles: Record<string, TitleInfo>): CosmeticEntry[] {
  const out: CosmeticEntry[] = cfg.shop.map((c) => ({ ...c }));
  for (const a of cfg.axioms.list) {
    for (const c of a.cosmetics) out.push({ ...c, condition: `Axiom ${a.name}, ${lemmasShort(a.at)}` });
  }
  for (const e of cfg.eras) out.push({ id: `frame-${e.id}`, slot: "frame", name: e.name, description: `Complete the ${e.name} set`, condition: `${e.name} set` });
  for (const t of Object.values(titles)) {
    out.push({ id: t.title, slot: "title", name: t.title, description: t.kind === "axiom" ? `Axiom ${t.source}` : t.source, condition: t.kind === "axiom" ? `Axiom ${t.source}` : `Achievement: ${t.title}` });
  }
  return out;
}

/** What a profile shows, in the order the profile editor lists it (SPEC §13.11). */
export const PROFILE_SLOTS = ["pictureFrame", "title", "banner", "frame", "nameOrnament"] as const satisfies readonly CosmeticSlot[];
export type ProfileSlot = (typeof PROFILE_SLOTS)[number];

/** The profile editor's rows, each with the slots it holds; Name and Picture also hold their own field (SPEC §13.11). */
export const PROFILE_ROWS = [
  { id: "name", label: "Name", slots: ["frame", "nameOrnament"] },
  { id: "picture", label: "Picture", slots: ["pictureFrame"] },
  { id: "title", label: "Title", slots: ["title"] },
  { id: "banner", label: "Banner", slots: ["banner"] },
  { id: "showcase", label: "Showcase", slots: [] },
] as const satisfies readonly { id: string; label: string; slots: readonly ProfileSlot[] }[];
export type ProfileRow = (typeof PROFILE_ROWS)[number]["id"];

/** A slot's items for the profile editor: the owned ones first, each group in catalog order. */
export function profileItems(cfg: EconomyConfig, titles: Record<string, TitleInfo>, slot: ProfileSlot, ownedIds: string[]): { item: CosmeticEntry; owned: boolean }[] {
  const all = catalogue(cfg, titles).filter((c) => c.slot === slot).map((item) => ({ item, owned: ownedIds.includes(item.id) }));
  return [...all.filter((x) => x.owned), ...all.filter((x) => !x.owned)];
}

/** A locked era's condition: "Build an Academy", "Build a House of Wisdom" (SPEC §13.7). */
export const buildLabel = (institute: string) => `Build ${/^[AEIOU]/.test(institute) ? "an" : "a"} ${institute}`;

/** A theme's tokens as CSS custom properties, for :root or a preview box, with the step colors for its scheme. */
export function themeVars(t: ThemeTokens): string {
  const steps = STEP_COLORS[t.scheme].map((c, i) => `--step-${i + 1}:${c};`).join("");
  return `${steps}--bg:${t.bg};--surface:${t.surface};--region:${t.region};--line:${t.line};--edge:${t.edge};--ink:${t.ink};--muted:${t.muted};--accent:${t.accent};--accent-soft:${t.accentSoft};--on-accent:${t.onAccent};--track:${t.track};--unranked:${t.bg};`;
}
/** The stylesheet that applies the equipped colors to the whole site, one for light mode and one for dark
 *  (SPEC §13.8), and to .site-look boxes inside the archive hub. A mode with no color keeps the default look. */
export function themeCss(light: CosmeticStyle | null, dark: CosmeticStyle | null): string {
  const block = (t: ThemeTokens) => `:root:root,.site-look.site-look{${themeVars(t)}color-scheme:${t.scheme}}`;
  return [
    light ? `@media not (prefers-color-scheme: dark){${block(themeTokens(light).light)}}` : "",
    dark ? `@media (prefers-color-scheme: dark){${block(themeTokens(dark).dark)}}` : "",
  ].join("");
}
