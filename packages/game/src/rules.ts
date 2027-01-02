/**
 * Change of State, Campaign: every number in the rules (docs/SPEC.md §15.2–15.4a). The manual reads them from here,
 * so it can't disagree with the game. The same numbers are in scripts/frontline_play.py; parity.test.ts compares them.
 */

export type Tier = 1 | 2 | 3 | 4;
export type Pays = "troops" | "insight";

export const TECHS = [
  "Embassies",
  "Navigation",
  "Cavalry",
  "Printing Press",
  "Cannon",
  "Star Forts",
  "Colonies",
  "Post Roads",
  "Scientific Revolution",
] as const;
export type Tech = (typeof TECHS)[number];

/** Cost in Insight and the tech it needs. The Scientific Revolution's cost depends on the players: use techCost. */
export const TECH_RULES: Record<Exclude<Tech, "Scientific Revolution">, { cost: number; needs: Tech | null }> = {
  Embassies: { cost: 5, needs: null },
  Navigation: { cost: 20, needs: null },
  Cavalry: { cost: 25, needs: null },
  "Printing Press": { cost: 40, needs: null },
  Cannon: { cost: 40, needs: null },
  "Star Forts": { cost: 20, needs: "Cannon" },
  Colonies: { cost: 20, needs: "Navigation" },
  "Post Roads": { cost: 20, needs: "Cavalry" },
};

export const RULES = {
  minPlayers: 3,
  maxPlayers: 7,
  /** Spring and Fall orders, ending in the Spring of year 18. */
  turns: 35,
  startTroops: 3,
  /** Sides on the die rolled for who picks first (starts.ts). */
  startDie: 20,
  questionsPerTurn: 1,
  /** Troops or Insight for a right answer. */
  pay: { 1: 3, 2: 9, 3: 18, 4: 30 } as Record<Tier, number>,
  /** Share of an answer's troops also paid in Insight with the Printing Press, rounded down. */
  printingPressShare: 0.5,
  giftCap: 5,
  cityIncome: { first: 2, perYear: 1, max: 5 },
  cityState: { start: 12, perFall: 2, max: 30, armUp: 3 },
  fort: { cost: 10, holdPercent: 150 },
  colony: { cost: 10, max: 3 },
  /** Bombarding troops for each one destroyed; forts halve the result. */
  bombardPerKill: 3,
  alliance: { minTurns: 2, maxTurns: 10, maxInfamy: 6 },
  /** How much the betrayed player's strength counts against their betrayer, in percent. */
  betrayal: { breakTurnPercent: 150, infamyPercent: 120, pointsPerTurnLeft: 10 },
  points: { city: 15, region: 5 },
  outrightHomes: 2,
  scienceAlerts: [60, 75, 90],
  /** Falls in a row a fallen science city must be held to win. */
  fallenCityFalls: 2,
  /** Skipped turns in a row before a bot takes the seat. */
  missedForBot: 3,
  /** Hours on a turn before the others can vote to skip a player. */
  skipAfterHours: 24,
} as const;

/** The Scientific Revolution's cost: 260 Insight for 3 or 4 players, 360 for more. */
export const scienceCost = (players: number): number => (players <= 4 ? 260 : 360);
/** Cities a science win needs at the Fall: the home, and a second one with 6 or 7 players. */
export const scienceCities = (players: number): number => (players >= 6 ? 2 : 1);

export const techCost = (tech: Tech, players: number): number =>
  tech === "Scientific Revolution" ? scienceCost(players) : TECH_RULES[tech].cost;
export const techNeeds = (tech: Tech): Tech | null =>
  tech === "Scientific Revolution" ? "Printing Press" : TECH_RULES[tech].needs;
