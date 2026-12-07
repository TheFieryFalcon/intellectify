/**
 * Bans from monthly problems and leaderboards (SPEC §12.2a). The owner sets them on /admin/bans; they live
 * in bans/{uid}, which every signed-in student can read, and firestore.rules refuses a banned student's
 * monthly writes. Read at most once every few minutes per tab, like the boards.
 */
import { monthEnd } from "@intellectify/content/monthly-marking";
import type { Backend, Ban } from "./backend";

const TTL_MS = 5 * 60_000;
let memo: { at: number; data: Promise<Ban[]> } | null = null;

/** Whether a ban is in force at `now` (ms). */
export const banActive = (b: Ban, now = Date.now()) => b.until === null || now < b.until;

/** The uids banned at `now`. */
export const bannedUids = (bans: Ban[], now = Date.now()) => new Set(bans.filter((b) => banActive(b, now)).map((b) => b.uid));

/** This student's ban, if one is in force. */
export const activeBan = (bans: Ban[], uid: string | undefined, now = Date.now()) => bans.find((b) => b.uid === uid && banActive(b, now)) ?? null;

/**
 * Every ban. A failed read (rules not deployed, offline) counts as none, so the boards and the monthly page
 * still load; firestore.rules enforces the monthly side regardless.
 */
export function loadBans(backend: Backend, force = false): Promise<Ban[]> {
  const now = Date.now();
  if (!force && memo && now - memo.at < TTL_MS) return memo.data;
  const data = backend.listBans().catch(() => [] as Ban[]);
  memo = { at: now, data };
  return data;
}

/** Forget the cached copy (after the owner changes a ban). */
export const forgetBans = () => (memo = null);

/** The end of a Perth calendar year, for "rest of the year" (SPEC §8.6 policy). */
export const endOfYear = (now = Date.now()) => monthEnd(`${new Date(now + 8 * 3600_000).getUTCFullYear()}-12`);

/** "Banned until 31 Dec 2026", or "Banned" for no end: the last day the ban covers, Perth time. */
export function banLabel(b: Pick<Ban, "until">, what = ""): string {
  const head = `Banned${what ? ` from ${what}` : ""}`;
  if (b.until === null) return head;
  const day = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Perth" }).format(b.until - 1);
  return `${head} until ${day}`;
}
