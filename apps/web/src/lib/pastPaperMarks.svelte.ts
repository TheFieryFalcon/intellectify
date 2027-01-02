/**
 * A student's self-marked past papers for one course (SPEC §8.7): the account's document when signed in, else
 * this browser's copy. A failed read never saves: the page says so and nothing is written until a reload.
 */
import type { PaperMarks, PastPaperMarks } from "./backend";
import { guestPapersToClaim, readGuestMarks, writeGuestMarks } from "./pastPapers";
import { session } from "./session.svelte";
import { onRemoteChange } from "./sync";

export class PastPaperMarksStore {
  marks = $state<PastPaperMarks>({ papers: {} });
  loaded = $state(false);
  /** The account's marks couldn't be read: nothing is saved, so a blank copy never replaces them. */
  failed = $state(false);
  readonly signedIn: boolean;

  constructor(
    readonly course: string,
    private readonly uid: string | null,
  ) {
    this.signedIn = !!uid;
  }

  async load() {
    if (!this.uid || !session.backend) {
      this.marks = readGuestMarks(this.course);
      this.loaded = true;
      return;
    }
    try {
      const account = await session.backend.loadPastPaperMarks(this.uid, this.course);
      // Marks entered signed out join the account, unless it already has that paper.
      const guest = readGuestMarks(this.course);
      for (const [year, rec] of guestPapersToClaim(account, guest)) {
        await session.backend.savePastPaperMark(this.uid, this.course, Number(year), rec);
        account.papers[year] = rec;
      }
      writeGuestMarks(this.course, { papers: {} });
      this.marks = account;
    } catch {
      this.failed = true;
    }
    this.loaded = true;
  }

  /** Take in papers marked on another device, or load again after a failed load. */
  async refresh() {
    if (!this.loaded || !this.uid || !session.backend || session.user?.uid !== this.uid) return;
    const saved = await session.backend.loadPastPaperMarks(this.uid, this.course);
    if (this.failed) {
      this.failed = false;
      await this.load();
    } else this.marks = saved;
  }

  /** Replace one paper's record. Throws when it can't be saved. */
  async save(year: number, rec: PaperMarks | null) {
    if (!this.loaded || this.failed) throw new Error("Your marks didn't load, so nothing can be saved. Reload the page.");
    const papers = { ...this.marks.papers };
    if (rec) papers[year] = rec;
    else delete papers[year];
    if (this.uid && session.backend) await session.backend.savePastPaperMark(this.uid, this.course, year, rec);
    else writeGuestMarks(this.course, { papers });
    this.marks = { papers };
  }
}

const stores = new Map<string, PastPaperMarksStore>();
onRemoteChange(() => Promise.allSettled([...stores.values()].map((s) => s.refresh())));
/** The store for the current user (or this browser, signed out) and course, loaded on first use. */
export function pastPaperMarks(course: string): PastPaperMarksStore | null {
  if (!session.ready) return null;
  const uid = session.user?.uid ?? null;
  const key = `${uid ?? "guest"}:${course}`;
  if (!stores.has(key)) {
    const s = new PastPaperMarksStore(course, uid);
    stores.set(key, s);
    void s.load();
  }
  return stores.get(key)!;
}
