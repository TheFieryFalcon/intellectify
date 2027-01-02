/** "Paper first" (SPEC §16.4): Tier 3+ and written questions are meant to be worked on paper. */
import { tierOf } from "@intellectify/engine";
import type { QuestionT } from "./content";

export const PAPER_FIRST_TIER = 3;
export const paperFirst = (q: QuestionT) => tierOf(q.rating) >= PAPER_FIRST_TIER || q.parts.some((p) => p.rubric);

const KEY = "intellectify:tip:paper";
const read = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};
/** The tip's id among the account's dismissed notes, so it stays dismissed on every device (SPEC §16.5a). */
export const PAPER_TIP = "paper-first";
/** The one-time tip, until dismissed (kept in this browser too, for questions shown signed out). */
export const paperTip = $state({ dismissed: typeof localStorage === "undefined" ? true : read() });
export function dismissPaperTip() {
  paperTip.dismissed = true;
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    /* not remembered; shows again next visit */
  }
}
