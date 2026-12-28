<script lang="ts">
  /**
   * Monthly moderation (SPEC §8.6): every record that earned milestone points, with its submissions, paste
   * signals and follow-up check. The moderator accepts points per milestone and marks it Verified, Needs
   * follow-up or Rejected. On Specialist, a full solve and the top score count only once explained live.
   */
  import type { CourseBundle, MonthlyIndexEntry, MonthlyProblemT } from "@intellectify/content";
  import { monthlyKey, monthEnd, MODERATION_DAYS, totalPoints } from "@intellectify/content/monthly-marking";
  import Markdown from "$lib/components/Markdown.svelte";
  import type { MonthlyRecord, MonthlyReview, MonthlySubmission } from "$lib/backend";
  import { loadCourse } from "$lib/content";
  import { loadMonthlyProblem, monthLabel, openedMonthly } from "$lib/monthly";
  import { session } from "$lib/session.svelte";
  import { bannedUids, loadBans } from "$lib/bans";

  type Entry = MonthlyIndexEntry & { course: string; courseName: string };
  let admin = $state<boolean | null>(null);
  let entries = $state<Entry[]>([]);
  let chosen = $state<string>("");
  let problem = $state<MonthlyProblemT | null>(null);
  let records = $state<MonthlyRecord[] | null>(null);
  let failed = $state(false);
  let open = $state<string | null>(null);
  let subs = $state<Record<string, MonthlySubmission[]>>({});
  let drafts = $state<Record<string, { milestones: Record<string, number>; liveExplained: boolean; note: string }>>({});
  let busy = $state<string | null>(null);
  let saveError = $state("");
  let banned = $state<Set<string>>(new Set());

  const entry = $derived(entries.find((e) => key(e) === chosen) ?? null);
  const key = (e: Entry) => monthlyKey(e.course, e.month, e.yearGroup);
  const total = $derived(problem ? totalPoints(problem) : 0);
  const scoring = $derived((records ?? []).filter((r) => r.points > 0).sort((a, b) => b.points - a.points));
  const top = $derived(scoring[0]?.points ?? 0);

  $effect(() => {
    const backend = session.backend;
    if (!backend || !session.user) return;
    backend.isAdmin().then(async (a) => {
      admin = a;
      if (!a) return;
      void loadBans(backend, true).then((b) => (banned = bannedUids(b)));
      const index = (await (await fetch("/content/index.json")).json()) as { id: string; name: string }[];
      const courses = await Promise.all(index.map((c) => loadCourse(fetch, c.id)));
      entries = courses.flatMap((c: CourseBundle) => openedMonthly(c.monthly).map((e) => ({ ...e, course: c.id, courseName: c.name }))).sort((a, b) => b.month.localeCompare(a.month) || a.yearGroup - b.yearGroup);
      chosen ||= entries[0] ? key(entries[0]) : "";
    });
  });

  $effect(() => {
    const e = entry;
    const backend = session.backend;
    if (!e || !backend || !admin) return;
    records = null;
    failed = false;
    open = null;
    void loadMonthlyProblem(fetch, e.course, e.month, e.yearGroup).then((p) => (problem = p));
    backend.listMonthly(key(e)).then(
      (rs) => (records = rs),
      () => (failed = true),
    );
  });

  async function expand(r: MonthlyRecord) {
    open = open === r.uid ? null : r.uid;
    if (open && entry && !subs[r.uid]) subs[r.uid] = await session.backend!.listMonthlySubmissions(key(entry), r.uid);
    drafts[r.uid] ??= { milestones: { ...(r.review?.milestones ?? r.best) }, liveExplained: r.review?.liveExplained ?? false, note: r.review?.note ?? "" };
  }

  /** On Specialist, a full solve and the top score need a live explanation before they're verified (SPEC §8.6). */
  const needsLive = (r: MonthlyRecord, points: number) => entry?.course === "specialist" && (points >= total || r.points >= top);

  async function review(r: MonthlyRecord, status: MonthlyReview["status"]) {
    const d = drafts[r.uid];
    if (!d || !entry || !problem || busy) return;
    const milestones = Object.fromEntries(problem.milestones.map((m) => [m.id, Math.max(0, Math.min(m.points, r.best[m.id] ?? 0, Number(d.milestones[m.id] ?? 0)))]));
    const points = Object.values(milestones).reduce((t, v) => t + v, 0);
    if (status === "verified" && needsLive(r, points) && !d.liveExplained) {
      saveError = "A full solve or the top score needs a live explanation first. Tick it once done, or lower the points.";
      return;
    }
    busy = r.uid;
    saveError = "";
    const rv: MonthlyReview = { status, milestones, points, liveExplained: d.liveExplained, note: d.note.trim(), at: Date.now(), by: session.user!.uid };
    try {
      await session.backend!.reviewMonthly(key(entry), r.uid, rv);
      records = records!.map((x) => (x.uid === r.uid ? { ...x, review: rv } : x));
    } catch (e) {
      saveError = `Couldn't save: ${(e as Error).message}`;
    } finally {
      busy = null;
    }
  }

  const when = (t: number) => new Date(t).toLocaleString("en-AU", { timeZone: "Australia/Perth", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  /** The last day before a Perth-midnight deadline: "7 Jan". */
  const lastDay = (t: number) => new Date(t - 1).toLocaleDateString("en-AU", { timeZone: "Australia/Perth", day: "numeric", month: "short" });
  const label = (e: Entry) => `${e.courseName}, Year ${e.yearGroup}, ${monthLabel(e.month)}`;
  const statusLabel = { verified: "Verified", rejected: "Rejected", "needs-follow-up": "Needs follow-up" } as const;
</script>

<div class="wrap narrow">
  <h1>Monthly moderation</h1>
  {#if admin === null}
    <p class="muted">Loading…</p>
  {:else if !admin}
    <p class="muted">Only the owner can see this page</p>
  {:else if !entries.length}
    <p class="muted">No monthly problems yet</p>
  {:else}
    <label class="pick">Problem
      <select bind:value={chosen}>
        {#each entries as e (key(e))}<option value={key(e)}>{label(e)}</option>{/each}
      </select>
    </label>
    {#if entry}
      <p class="muted small">Moderation ends {lastDay(monthEnd(entry.month) + MODERATION_DAYS * 86_400_000)}. Results count only once verified.</p>
    {/if}
    {#if failed}
      <p class="muted">Couldn't load the records</p>
    {:else if !records}
      <p class="muted">Loading…</p>
    {:else if !scoring.length}
      <p class="muted">No scoring records</p>
    {:else}
      {#each scoring as r (r.uid)}
        <article class="card">
          <button class="head" onclick={() => expand(r)} aria-expanded={open === r.uid}>
            <span class="name">{r.name}</span>
            <span class="muted">{r.points}/{total}, {r.submissions} submission{r.submissions === 1 ? "" : "s"}</span>
            <span class="chip" class:ok={r.review?.status === "verified"} class:bad={r.review?.status === "rejected"}>{r.review ? statusLabel[r.review.status] : "To review"}</span>
            {#if banned.has(r.uid)}<span class="chip bad">Banned</span>{/if}
            {#if r.followUp?.result?.verdict === "doubtful"}<span class="chip bad">Follow-up doubtful</span>{:else if !r.followUp}<span class="chip">No follow-up</span>{/if}
          </button>
          {#if open === r.uid && problem}
            {@const d = drafts[r.uid]}
            {#if r.followUp}
              <h2>Follow-up ({r.followUp.seconds} s{r.followUp.result ? `, ${r.followUp.result.verdict}` : ", not marked"})</h2>
              {#each r.followUp.questions as q, i (i)}
                <div class="qa"><Markdown text={q} /><p class="reply">{r.followUp.replies[i] || "(no answer)"}</p>{#if r.followUp.result?.answers[i]}<p class="muted small">{r.followUp.result.answers[i].ok ? "Fits" : "Doesn't fit"}: {r.followUp.result.answers[i].note}</p>{/if}</div>
              {/each}
              {#if r.followUp.result?.summary}<p class="muted small">{r.followUp.result.summary}</p>{/if}
            {/if}
            <h2>Submissions</h2>
            {#each subs[r.uid] ?? [] as s (s.id)}
              <details class="sub" open={s.id === r.bestSubmission}>
                <summary>{when(s.at)}, {Math.round(s.result.score * total * 2) / 2}/{total}, {s.marker}{#if s.signals}, {s.signals.seconds} s, {s.signals.blocked} blocked pastes, {s.signals.bursts} bursts{/if}{s.id === r.bestSubmission ? ", best" : ""}</summary>
                <Markdown text={s.answer} />
                <ul class="marks">{#each s.result.criteria as c (c.id)}<li>{c.id.replace(/^a\./, "")}: {c.awarded}/{c.points}. {c.feedback}</li>{/each}</ul>
              </details>
            {:else}
              <p class="muted">Loading…</p>
            {/each}
            {#if d}
              <h2>Review</h2>
              <div class="grid">
                {#each problem.milestones as m (m.id)}
                  <label>{m.name} <span class="muted">(best {r.best[m.id] ?? 0}/{m.points})</span>
                    <input type="number" min="0" max={Math.min(m.points, r.best[m.id] ?? 0)} step="0.5" bind:value={d.milestones[m.id]} />
                  </label>
                {/each}
              </div>
              <label class="tick"><input type="checkbox" bind:checked={d.liveExplained} /> Explained live</label>
              <label class="note">Note to the student <input type="text" maxlength="300" bind:value={d.note} /></label>
              <div class="acts">
                <button class="btn primary" disabled={busy === r.uid} onclick={() => review(r, "verified")}>Verify</button>
                <button class="btn" disabled={busy === r.uid} onclick={() => review(r, "needs-follow-up")}>Needs follow-up</button>
                <button class="btn" disabled={busy === r.uid} onclick={() => review(r, "rejected")}>Reject</button>
                <a class="btn link" href="/admin/bans?uid={r.uid}">{banned.has(r.uid) ? "Change ban" : "Ban"}</a>
              </div>
              {#if saveError}<p class="warn">{saveError}</p>{/if}
            {/if}
          {/if}
        </article>
      {/each}
    {/if}
  {/if}
</div>

<style>
  .pick { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--muted); margin: 12px 0; }
  .pick select { max-width: 100%; }
  .small { font-size: 12px; }
  .card { margin-top: 12px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 14px 16px; overflow-wrap: anywhere; }
  .head { all: unset; cursor: pointer; display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: baseline; width: 100%; }
  .head:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .name { font-weight: 600; }
  .chip { font-size: 11px; border: 1px solid var(--line); border-radius: 999px; padding: 0 8px; color: var(--muted); }
  .chip.ok { color: var(--accent); border-color: var(--accent); }
  .chip.bad { color: var(--danger, #b3261e); border-color: currentColor; }
  h2 { font-family: var(--font-body); font-size: 12px; font-weight: 500; color: var(--muted); margin: 16px 0 6px; }
  .qa { margin-bottom: 10px; font-size: 14px; }
  .reply { margin: 4px 0; padding-left: 10px; border-left: 2px solid var(--line); white-space: pre-wrap; }
  .sub { margin: 6px 0; font-size: 14px; }
  .sub summary { cursor: pointer; color: var(--muted); font-size: 13px; }
  .marks { font-size: 13px; color: var(--muted); padding-left: 18px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px 14px; font-size: 13px; }
  .grid label, .note { display: flex; flex-direction: column; gap: 3px; }
  .note { margin-top: 10px; font-size: 13px; }
  .tick { display: flex; gap: 8px; margin-top: 10px; font-size: 14px; }
  .acts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .warn { color: var(--danger, #b3261e); font-size: 13px; }
</style>
