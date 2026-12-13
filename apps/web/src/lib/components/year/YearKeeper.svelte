<script lang="ts">
  /**
   * Moves students up a year and makes their Year in Review (SPEC §5.3a). Runs once per signed-in student, after
   * the profile loads; it shows nothing itself (the review is a celebration).
   */
  import { celebrate } from "$lib/celebrations.svelte";
  import { loadCourse } from "$lib/content";
  import { ENROLLED_COURSES } from "$lib/iterate.svelte";
  import { profileFor, type ProfileStore } from "$lib/profile.svelte";
  import { courseProgress, session } from "$lib/session.svelte";
  import { buildYearReview } from "$lib/yearReview";
  import { advance, schoolYearNow, schoolYearWindow, storedYear, totalsOf } from "$lib/yearGroup";

  const JOB_LIMIT = 100;
  const profile = $derived(profileFor(session.backend, session.user));
  const done = new Set<string>();

  $effect(() => {
    const p = profile;
    const uid = session.user?.uid;
    if (!p?.loaded || p.failed || !uid || done.has(uid)) return;
    if (!p.profile.placement && !p.profile.yearGroup) return; // not onboarded yet
    done.add(uid);
    void keep(p, uid).catch(() => done.delete(uid));
  });

  async function keep(p: ProfileStore, uid: string) {
    // The calendars come with the course bundle; without them, the school year can't be told.
    await loadCourse(fetch, ENROLLED_COURSES[0]!.id);
    const stored = storedYear(p.profile);
    if (!stored) return;
    const step = advance(stored, schoolYearNow(), totalsOf(p.profile));
    if (step) await p.setYearGroup(step.next, step.due);
    else if (!p.profile.yearGroup) await p.setYearGroup(stored);
    if (p.profile.yearReviewDue) await review(p, uid);
  }

  /** Never from a failed read: if anything didn't load, nothing is shown or saved, and it's tried again next visit. */
  async function review(p: ProfileStore, uid: string) {
    const due = p.profile.yearReviewDue!;
    const economy = p.economy;
    for (let i = 0; !economy.loaded && i < 150; i++) await new Promise((r) => setTimeout(r, 200));
    if (!economy.loaded) return;
    const courses = await Promise.all(
      ENROLLED_COURSES.map(async (c) => {
        const store = courseProgress(c.id)!;
        await store.ready;
        return { bundle: await loadCourse(fetch, c.id), store };
      }),
    );
    if (economy.failed || courses.some((c) => c.store.failed) || p.failed) return;
    const jobs = await session.backend!.loadMarkingJobs(uid);
    const r = buildYearReview({
      due,
      jobs,
      jobLimit: JOB_LIMIT,
      window: schoolYearWindow(due.schoolYear),
      courses: courses.map((c) => ({ bundle: c.bundle, progress: c.store.progress })),
      economy: { cards: Object.keys(economy.state.cards).length, axioms: economy.state.axiomsProven },
      at: Date.now(),
    });
    await p.saveYearReview(r);
    celebrate({ kind: "yearReview", review: r });
  }
</script>
