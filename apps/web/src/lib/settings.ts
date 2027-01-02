/** Profile settings as saved to the account, and how a change to one combines with the saved copy (SPEC §17.2a). */
import type { Profile } from "./backend/types";

export type Settings = Partial<
  Pick<Profile, "showRewards" | "iterate" | "courses" | "defaultCourse" | "monthlyPledge" | "yearGroup" | "hideYear12" | "yearReviewDue" | "yearReviews" | "effort" | "handwriting" | "historyClearedAt" | "pictureAt">
>;

/** Settings that are maps: a change holds only the entries it touches, so it never undoes another device's. */
const MAPS = ["iterate", "yearReviews", "effort", "historyClearedAt"] as const;

export function withSettings<P extends Partial<Profile>>(profile: P, change: Settings): P {
  const next = { ...profile, ...change } as P & Settings;
  for (const k of MAPS) if (change[k]) Object.assign(next, { [k]: { ...profile[k], ...change[k] } });
  return next;
}
