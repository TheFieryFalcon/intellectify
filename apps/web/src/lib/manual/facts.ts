import { RULES, TECHS, season, scienceCities, techCost, type Tier } from "@intellectify/game";
import { MAPS } from "$lib/game/maps";

/**
 * The numbers the manual may use, as `{{name}}` in an article (docs/change-of-state.md §12.1). All of them come from
 * the game's own rules, so the manual can't disagree with the game.
 */
const times = (percent: number): string => String(percent / 100);
const count = (n: number, what: string): string => (n === 1 ? `one ${what}` : `${n} ${what}s`);
/** The Scientific Revolution costs one amount on the smallest map and another on the rest. */
const scienceCosts = [...new Set(MAPS.map((m) => m.file.scienceCost))];
const tiers: Tier[] = [1, 2, 3, 4];

export const FACTS: Record<string, string> = Object.fromEntries(
  Object.entries({
    players: `${RULES.minPlayers} to ${RULES.maxPlayers}`,
    turns: RULES.turns,
    firstTurn: season(0),
    lastTurn: season(RULES.turns - 1),
    startTroops: RULES.startTroops,
    questions: count(RULES.questionsPerTurn, "question"),
    ...Object.fromEntries(tiers.map((t) => [`pay.${t}`, RULES.pay[t]])),
    "gift.cap": RULES.giftCap,
    "city.first": RULES.cityIncome.first,
    "city.perYear": RULES.cityIncome.perYear,
    "city.max": RULES.cityIncome.max,
    "cityState.start": RULES.cityState.start,
    "cityState.perFall": RULES.cityState.perFall,
    "cityState.max": RULES.cityState.max,
    "cityState.armUp": RULES.cityState.armUp,
    "fort.cost": RULES.fort.cost,
    "fort.hold": times(RULES.fort.holdPercent),
    "colony.cost": RULES.colony.cost,
    "colony.max": RULES.colony.max,
    "bombard.perKill": RULES.bombardPerKill,
    "bombard.perKillFort": RULES.bombardPerKill * 2,
    "ally.minTurns": RULES.alliance.minTurns,
    "ally.maxTurns": RULES.alliance.maxTurns,
    "ally.maxInfamy": RULES.alliance.maxInfamy,
    "betrayal.now": times(RULES.betrayal.breakTurnPercent),
    "betrayal.after": times(RULES.betrayal.infamyPercent),
    "betrayal.points": RULES.betrayal.pointsPerTurnLeft,
    "points.city": RULES.points.city,
    "points.region": RULES.points.region,
    homes: RULES.outrightHomes,
    "science.small": scienceCosts[0]!,
    "science.large": scienceCosts[1]!,
    "science.cities": scienceCities(7),
    "science.alerts": RULES.scienceAlerts.map((a) => `${a}%`).join(" and "),
    fallenFalls: RULES.fallenCityFalls,
    missed: RULES.missedForBot,
    skipHours: RULES.skipAfterHours,
    ...Object.fromEntries(TECHS.filter((t) => t !== "Scientific Revolution").map((t) => [`cost.${t}`, techCost(t, MAPS[0]!.map)])),
  }).map(([k, v]) => [k, String(v)]),
);
