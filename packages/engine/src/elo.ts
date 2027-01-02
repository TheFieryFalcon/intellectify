/** Elo rating tiers (docs/SPEC.md §15.7): 200 points each, in the materials of the six highest level tiers. */
export const ELO_TIERS = [
  { key: "novice", name: "Novice", min: 0, material: "diamond" },
  { key: "beginner", name: "Beginner", min: 1200, material: "ruby" },
  { key: "journeyman", name: "Journeyman", min: 1400, material: "tanzanite" },
  { key: "expert", name: "Expert", min: 1600, material: "vibranium" },
  { key: "master", name: "Master", min: 1800, material: "solarium" },
  { key: "grandmaster", name: "Grandmaster", min: 2000, material: "antimatter" },
] as const;
export type EloTier = (typeof ELO_TIERS)[number];

export const eloTier = (elo: number): EloTier => [...ELO_TIERS].reverse().find((t) => elo >= t.min) ?? ELO_TIERS[0];
