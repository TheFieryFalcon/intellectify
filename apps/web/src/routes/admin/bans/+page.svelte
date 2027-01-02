<script lang="ts">
  /**
   * Bans (SPEC §12.2a): the owner bans a student from monthly problems and leaderboards, for the rest of the
   * year (the second-offense rule, §8.6), to a chosen day, or with no end; and lifts a ban. It also takes down
   * a student's profile picture (docs/change-of-state.md §11.1).
   */
  import { page } from "$app/state";
  import type { Ban, PublicProfile } from "$lib/backend";
  import { banActive, banLabel, endOfYear, loadBans } from "$lib/bans";
  import { forgetBoards, loadPublicProfiles } from "$lib/boards";
  import { loadPicture, pictureOf, removePicture } from "$lib/picture.svelte";
  import { session } from "$lib/session.svelte";

  let admin = $state<boolean | null>(null);
  let profiles = $state<PublicProfile[]>([]);
  let bans = $state<Ban[] | null>(null);
  let failed = $state(false);
  let search = $state("");
  let picked = $state<string | null>(page.url.searchParams.get("uid"));
  let length = $state<"year" | "day" | "none">("year");
  let day = $state("");
  let busy = $state(false);
  let error = $state("");

  async function load() {
    const backend = session.backend!;
    forgetBoards();
    try {
      [bans, profiles] = await Promise.all([backend.listBans(), loadPublicProfiles(backend, true).catch(() => [])]);
    } catch {
      failed = true;
    }
  }
  $effect(() => {
    const backend = session.backend;
    if (!backend || !session.user) return;
    void backend.isAdmin().then((a) => {
      admin = a;
      if (a) void load();
    });
  });

  const name = (uid: string) => profiles.find((p) => p.uid === uid)?.displayName ?? uid;
  const matches = $derived(search.trim() ? profiles.filter((p) => p.displayName.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 8) : []);
  const now = Date.now();
  const current = $derived(bans?.find((b) => b.uid === picked) ?? null);
  const active = $derived((bans ?? []).filter((b) => banActive(b, now)).sort((a, b) => name(a.uid).localeCompare(name(b.uid))));
  const ended = $derived((bans ?? []).filter((b) => !banActive(b, now)).sort((a, b) => (b.until ?? 0) - (a.until ?? 0)));

  /** The ban covers the chosen day, to midnight Perth time. */
  function until(): number | null | undefined {
    if (length === "none") return null;
    if (length === "year") return endOfYear(now);
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
    if (!m) return undefined;
    const t = Date.UTC(+m[1]!, +m[2]! - 1, +m[3]! + 1) - 8 * 3600_000;
    return t > now ? t : undefined;
  }

  async function act(fn: () => Promise<void>) {
    busy = true;
    error = "";
    try {
      await fn();
      await load();
      // Every later read (the boards, the monthly page) sees the change.
      void loadBans(session.backend!, true);
    } catch (e) {
      error = `Couldn't save: ${(e as Error).message}`;
    } finally {
      busy = false;
    }
  }
  function ban() {
    const t = until();
    if (!picked || t === undefined) return (error = "Choose a day after today");
    void act(() => session.backend!.setBan(picked!, t));
  }
  $effect(() => {
    if (admin && picked) void loadPicture(session.backend, picked);
  });
  async function takeDown() {
    busy = true;
    error = (await removePicture(session.backend!, picked!)) ? "" : "Couldn't remove the picture, try again";
    busy = false;
  }
  const lift = (uid: string) => act(() => session.backend!.liftBan(uid));
  const endDay = (t: number) => new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Perth" }).format(t - 1);
</script>

<div class="wrap narrow">
  <h1>Bans</h1>
  {#if admin === null}
    <p class="muted">Loading…</p>
  {:else if !admin}
    <p class="muted">Only the owner can see this page</p>
  {:else if failed}
    <p class="muted">Couldn't load the bans. <button class="btn link" onclick={load}>Try again</button></p>
  {:else if bans === null}
    <p class="muted">Loading…</p>
  {:else}
    <p class="muted small">A banned student can't submit monthly answers and isn't on any leaderboard.</p>

    <section class="card">
      <h2 class="first">Ban a student</h2>
      {#if picked}
        <p class="who"><a href="/profile/{picked}">{name(picked)}</a>{#if current && banActive(current, now)} <span class="chip">{banLabel(current)}</span>{/if} <button class="btn link" onclick={() => (picked = null)}>Change</button></p>
        {#if pictureOf(picked)}<p class="pic"><img src={pictureOf(picked)} alt="" width="48" height="48" /><button class="btn" disabled={busy} onclick={takeDown}>Remove picture</button></p>{/if}
        <fieldset>
          <legend>Until</legend>
          <label><input type="radio" bind:group={length} value="year" /> End of the year ({endDay(endOfYear(now))})</label>
          <label><input type="radio" bind:group={length} value="day" /> <input type="date" bind:value={day} onfocus={() => (length = "day")} aria-label="Last day of the ban" /></label>
          <label><input type="radio" bind:group={length} value="none" /> No end</label>
        </fieldset>
        <div class="acts">
          <button class="btn primary" disabled={busy} onclick={ban}>{current && banActive(current, now) ? "Change ban" : "Ban"}</button>
          {#if current}<button class="btn" disabled={busy} onclick={() => lift(current.uid)}>Lift</button>{/if}
        </div>
      {:else}
        <label class="search">Name <input type="search" bind:value={search} autocomplete="off" /></label>
        {#if search.trim() && !matches.length}<p class="muted small">No one by that name</p>{/if}
        <ul class="matches">
          {#each matches as p (p.uid)}<li><button class="btn link" onclick={() => ((picked = p.uid), (search = ""))}>{p.displayName}</button>{#if p.banned}<span class="chip">Banned</span>{/if}</li>{/each}
        </ul>
      {/if}
      {#if error}<p class="warn">{error}</p>{/if}
    </section>

    <h2>Banned <span class="muted">{active.length}</span></h2>
    {#if !active.length}<p class="muted">No one</p>{/if}
    <ul class="list">
      {#each active as b (b.uid)}
        <li><a href="/profile/{b.uid}">{name(b.uid)}</a><span class="muted">{b.until === null ? "No end" : `To ${endDay(b.until)}`}</span><button class="btn link" onclick={() => (picked = b.uid)}>Change</button><button class="btn link" disabled={busy} onclick={() => lift(b.uid)}>Lift</button></li>
      {/each}
    </ul>
    {#if ended.length}
      <h2>Ended <span class="muted">{ended.length}</span></h2>
      <ul class="list">
        {#each ended as b (b.uid)}
          <li><a href="/profile/{b.uid}">{name(b.uid)}</a><span class="muted">Ended {endDay(b.until!)}</span><button class="btn link" onclick={() => (picked = b.uid)}>Ban again</button><button class="btn link" disabled={busy} onclick={() => lift(b.uid)}>Remove</button></li>
        {/each}
      </ul>
    {/if}
  {/if}
</div>

<style>
  .small { font-size: 13px; }
  .card { margin-top: 12px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 14px 16px; }
  h2 { font-family: var(--font-body); font-size: 14px; font-weight: 600; margin: 20px 0 8px; }
  h2.first { margin-top: 0; }
  .who { display: flex; flex-wrap: wrap; gap: 8px; align-items: baseline; }
  .pic { display: flex; align-items: center; gap: 12px; }
  .pic img { border-radius: 50%; }
  fieldset { border: 0; padding: 0; margin: 10px 0 0; display: flex; flex-direction: column; gap: 6px; font-size: 14px; }
  legend { font-size: 13px; color: var(--muted); margin-bottom: 4px; }
  fieldset label { display: flex; gap: 8px; align-items: center; }
  .search { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--muted); }
  .matches, .list { list-style: none; padding: 0; margin: 8px 0 0; }
  .matches li, .list li { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; padding: 6px 0; border-bottom: 1px solid var(--line); }
  .chip { font-size: 11px; border: 1px solid var(--line); border-radius: 999px; padding: 0 8px; color: var(--muted); }
  .acts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .warn { color: var(--danger, #b3261e); font-size: 13px; }
</style>
