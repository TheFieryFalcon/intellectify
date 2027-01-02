<script lang="ts">
  /**
   * Your own marking key (SPEC §10.4): instant marking with no queue. The key stays in this browser and
   * goes only to the provider, never to Intellectify's servers.
   */
  import { maxEffort } from "@intellectify/content/marking";
  import { loadByok, loadEffort, PROVIDER_LABEL, saveByok, saveEffort, testKey, type ByokProvider } from "$lib/byok";
  import { profileFor } from "$lib/profile.svelte";
  import ShiftKeySettings from "$lib/components/ShiftKeySettings.svelte";
  import { ITERATE_FACTS } from "$lib/iterate.svelte";
  import { courseLabel, loadCourseIndex, questionTotal, type CourseEntry } from "$lib/courses";
  import { setStylus, stylusOn } from "$lib/ink";
  import HelpTip from "$lib/components/HelpTip.svelte";
  import { session } from "$lib/session.svelte";
  import { currentYear, schoolYearNow, storedYear, totalsOf } from "$lib/yearGroup";
  import { emptyEquipped, equippedColors, type StudentYear } from "@intellectify/engine";

  /** The account's profile: Iterate Mode, Show rewards and Shift keys are saved to it. */
  const profile = $derived(profileFor(session.backend, session.user));
  /** The owner's account (the `admin` claim) gets a link to the error reports. */
  let admin = $state(false);
  $effect(() => void session.backend?.isAdmin().then((a) => (admin = a)).catch(() => {}));
  /** Site colors (SPEC §13.8): one for light mode and one for dark, from the colors owned. */
  const economy = $derived(profile?.economy);
  const colors = $derived(equippedColors(economy?.state.equipped ?? emptyEquipped()));
  const ownedColors = $derived((economy?.config?.colors ?? []).filter((c) => economy!.state.owned.includes(c.id)));
  const COLOR_MODES = ["light", "dark"] as const;
  /** Handwriting pad (SPEC §7.2, §16.5): on unless turned off; the account's choice once there is one. */
  let stylus = $state(stylusOn());
  $effect(() => {
    if (profile?.profile.handwriting !== undefined) stylus = profile.profile.handwriting;
  });
  function setPad() {
    setStylus(stylus);
    void profile?.setHandwriting(stylus).catch(() => {});
  }

  const saved = loadByok();
  let provider = $state<ByokProvider>(saved?.provider ?? "gemini");
  let key = $state("");
  let current = $state(saved);
  let show = $state(false);

  /** Marking effort (SPEC §10.4): 1–2 free, 1–10 with an own key. */
  const marker = $derived(current?.provider ?? "free");
  const top = $derived(maxEffort(marker));
  const EFFORT_MAX = 10;
  let effort = $state(loadEffort(saved?.provider ?? "free"));
  $effect(() => {
    // The account's level, or a change made on another device.
    void profile?.profile.effort?.[marker];
    effort = loadEffort(marker);
  });
  const setEffort = (v: number) => {
    effort = v;
    saveEffort(marker, v);
  };

  /** Courses (SPEC §2.2): every course on the site, to sign up to or leave, and the default one. */
  let courseList = $state<CourseEntry[]>([]);
  $effect(() => void loadCourseIndex(fetch).then((l) => (courseList = l)));
  const enrolled = $derived(profile?.loaded ? profile.enrolled : []);
  let courseError = $state("");
  async function changeCourses(run: () => Promise<void>) {
    courseError = "";
    await run().catch((e) => (courseError = (e as Error).message));
  }

  /** Year (SPEC §5.3a): corrects the year group for this school year, keeping its starting totals. */
  const year = $derived(profile?.loaded ? currentYear(profile.profile) : null);
  let yearError = $state("");
  async function setYear(y: StudentYear) {
    if (!profile) return;
    const now = schoolYearNow();
    const s = storedYear(profile.profile);
    yearError = "";
    await profile.setYearGroup({ year: y, schoolYear: now, start: s && s.schoolYear === now ? (s.start ?? null) : totalsOf(profile.profile) }).catch((e) => (yearError = (e as Error).message));
  }

  const masked = (k: string) => (k.length > 8 ? `${k.slice(0, 4)}…${k.slice(-4)}` : "••••");
  function save(e: SubmitEvent) {
    e.preventDefault();
    if (!key.trim()) return;
    current = { provider, key: key.trim() };
    saveByok(current);
    key = "";
  }
  function remove() {
    saveByok(null);
    current = null;
    tested = null;
  }
  /** Test the saved key (or the one being typed) with the provider. */
  let tested = $state<string | null>(null);
  let testing = $state(false);
  async function test() {
    const byok = key.trim() ? { provider, key: key.trim() } : current;
    if (!byok || testing) return;
    testing = true;
    tested = null;
    const r = await testKey(byok);
    tested = r === "ok" ? "Key works" : r === "refused" ? `${PROVIDER_LABEL[byok.provider]} refused this key` : `Couldn't reach ${PROVIDER_LABEL[byok.provider]}`;
    testing = false;
  }
</script>

<div class="wrap narrow">
  <h1>Settings</h1>
  {#if admin}<p class="admin"><a href="/admin/reports">Error reports</a> <a href="/admin/monthly">Monthly moderation</a> <a href="/admin/bans">Bans</a></p>{/if}
  {#if session.user}
    <section class="card row">
      <div><h2>Profile</h2><span class="muted">{session.user.displayName}</span></div>
      <a class="btn" href="/profile/{session.user.uid}?edit">Edit profile</a>
    </section>
  {/if}
  {#if session.user && profile?.loaded && courseList.length}
    <section class="card">
      <h2>Courses</h2>
      <div class="toggles">
        {#each courseList as c (c.id)}
          {@const on = enrolled.includes(c.id)}
          <div class="toggle">
            <label class="switch"><input type="checkbox" checked={on} disabled={profile.failed || (on && enrolled.length === 1)} onchange={(e) => void changeCourses(() => profile.setEnrolled(c.id, e.currentTarget.checked))} /> {c.name}</label>
            {#if !questionTotal(c)}<span class="muted tag">No questions yet</span>{/if}
          </div>
        {/each}
        {#if enrolled.length > 1}
          <div class="toggle">
            <label class="switch">Default course
              <select value={profile.defaultCourse} disabled={profile.failed} onchange={(e) => void changeCourses(() => profile.setDefaultCourse(e.currentTarget.value))}>
                {#each enrolled as id (id)}<option value={id}>{courseLabel(id, courseList)}</option>{/each}
              </select>
            </label>
            <HelpTip text="Opens after you sign in" />
          </div>
        {/if}
        {#if courseError}<p class="err" role="alert">{courseError}</p>{/if}
      </div>
    </section>
  {/if}
  <section class="card">
    <h2>General</h2>
    <div class="toggles">
      <div class="toggle">
        <label class="switch"><input type="checkbox" bind:checked={stylus} onchange={setPad} /> Handwriting pad</label>
        <HelpTip text="Write maths with a pen or finger" />
      </div>
      {#if session.user && profile}
        {#each enrolled as id (id)}
          <div class="toggle">
            <label class="switch"><input type="checkbox" checked={profile.iterateOn(id)} disabled={!profile.loaded || profile.failed} onchange={(e) => void profile.setIterate(id, e.currentTarget.checked).catch(() => {})} /> Iterate Mode ({courseLabel(id, courseList)})</label>
            <HelpTip text={ITERATE_FACTS} />
          </div>
        {/each}
        {#if year}
          <div class="toggle">
            <label class="switch">Year
              <select value={year} disabled={profile.failed} onchange={(e) => void setYear(Number(e.currentTarget.value) as StudentYear)}>
                {#each [10, 11, 12] as y (y)}<option value={y}>Year {y}</option>{/each}
              </select>
            </label>
            <HelpTip text="Moves up at the end of each school year" />
          </div>
          {#if yearError}<p class="err" role="alert">{yearError}</p>{/if}
          {#if year < 12}
            <div class="toggle">
              <label class="switch"><input type="checkbox" checked={profile.profile.hideYear12 !== false} disabled={profile.failed} onchange={(e) => void profile.setHideYear12(e.currentTarget.checked).catch(() => {})} /> Hide Year 12 on the map</label>
              <HelpTip text="Year 12 units show as blank outlines" />
            </div>
          {/if}
        {/if}
        <div class="toggle">
          <label class="switch"><input type="checkbox" checked={profile.profile.showRewards !== false} disabled={profile.failed} onchange={(e) => void profile.setShowRewards(e.currentTarget.checked).catch(() => {})} /> Show rewards</label>
          <HelpTip text="Shows Lemmas and packs" />
        </div>
        {#if economy?.loaded && !economy.failed && economy.config}
          {#each COLOR_MODES as m (m)}
            <div class="toggle">
              <label class="switch">{m === "light" ? "Light mode color" : "Dark mode color"}
                <select value={colors[m] ?? ""} onchange={(e) => economy.equipColor(e.currentTarget.value || null, m)}>
                  <option value="">Default</option>
                  {#each ownedColors as c (c.id)}<option value={c.id}>{c.name}</option>{/each}
                </select>
              </label>
            </div>
          {/each}
        {/if}
      {/if}
    </div>
  </section>
  <section class="card">
    <h2>Marking key</h2>
    <dl class="facts">
      <dt>Marking</dt>
      <dd>{current ? `Your ${PROVIDER_LABEL[current.provider]} key (${masked(current.key)})` : "Free (shared, may queue)"}</dd>
      <dt>Stored</dt>
      <dd>This browser only</dd>
      <dt>Sent to</dt>
      <dd>{current ? PROVIDER_LABEL[current.provider] : "—"}</dd>
    </dl>

    <form onsubmit={save}>
      <fieldset>
        <legend>Provider</legend>
        <div class="providers">
          {#each Object.entries(PROVIDER_LABEL) as [id, name] (id)}
            <label class="provider" class:on={provider === id}>
              <input type="radio" name="provider" value={id} checked={provider === id} onchange={() => (provider = id as ByokProvider)} />{name}
            </label>
          {/each}
        </div>
      </fieldset>
      <div class="field">
        <label for="key">API key</label>
        <div class="keyrow">
          <input id="key" type={show ? "text" : "password"} autocomplete="off" spellcheck="false" bind:value={key} placeholder={current ? "Replace key" : "Paste key"} />
          <button type="button" class="btn link" onclick={() => (show = !show)}>{show ? "Hide" : "Show"}</button>
        </div>
      </div>
      <div class="actions">
        <button class="btn primary" disabled={!key.trim()}>Save</button>
        <button type="button" class="btn" onclick={test} disabled={testing || (!key.trim() && !current)}>{testing ? "Testing" : "Test key"}</button>
        {#if current}<button type="button" class="btn quiet" onclick={remove}>Remove key</button>{/if}
        {#if tested}<span class="note" class:err={tested !== "Key works"} role="status">{tested}</span>{/if}
      </div>
    </form>
  </section>
  <section class="card">
    <h2>Marking effort</h2>
    <div class="effort">
      <div class="slider">
      <input
        id="effort"
        type="range"
        min="1"
        max={EFFORT_MAX}
        step="1"
        value={effort}
        style="--fill: {(100 * (effort - 1)) / (EFFORT_MAX - 1)}%; --cap: {(100 * (top - 1)) / (EFFORT_MAX - 1)}%"
        aria-label="Marking effort"
        aria-valuetext={top < EFFORT_MAX ? `${effort} of ${EFFORT_MAX}, up to ${top} without your own key` : `${effort} of ${EFFORT_MAX}`}
        oninput={(e) => {
          // Levels above the cap show but can't be chosen: the thumb stops at the cap.
          const v = Math.min(Number(e.currentTarget.value), top);
          e.currentTarget.value = String(v);
          setEffort(v);
        }}
        onchange={() => void profile?.setEffort(marker, effort).catch(() => {})}
      />
      <div class="ticks" aria-hidden="true">
        {#each Array.from({ length: EFFORT_MAX }, (_, i) => i + 1) as n (n)}<span class:locked={n > top}>{n}</span>{/each}
      </div>
      </div>
      <output for="effort">{effort}</output>
    </div>
    {#if top < EFFORT_MAX}
      <dl class="facts">
        <dt>Free</dt>
        <dd>1–{top}</dd>
        <dt>Own key</dt>
        <dd>1–{EFFORT_MAX}</dd>
      </dl>
    {/if}
  </section>
  <!-- Set on any device; the keys work on the phone keyboard (SPEC §7.2), saved to the account. -->
  {#if session.user}<ShiftKeySettings {profile} />{/if}

  <p class="legal"><a href="/privacy">Privacy Policy</a></p>
</div>

<style>
  h1 { margin: 0 0 14px; font-size: 26px; }
  .card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 22px; display: flex; flex-direction: column; gap: 16px; }
  .card.row { flex-direction: row; align-items: center; justify-content: space-between; }
  .card.row div { min-width: 0; overflow-wrap: anywhere; }
  .card.row .btn { flex: none; }
  h2 { margin: 0; font-family: var(--font-body); font-size: 15px; font-weight: 600; }
  .facts { display: grid; grid-template-columns: auto 1fr; gap: 4px 16px; margin: 0; font-size: 14px; }
  .switch { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; }
  .toggles { display: flex; flex-direction: column; gap: 12px; }
  /* Each setting's row anchors its (?) tip, so the tip opens above the row inside the card. */
  .toggle { position: relative; display: flex; align-items: center; gap: 8px; }
  .facts dt { color: var(--muted); }
  .facts dd { margin: 0; }
  form { display: flex; flex-direction: column; gap: 10px; }
  fieldset { border: 0; padding: 0; margin: 0; }
  legend, label[for="key"] { font-size: 12px; color: var(--muted); padding: 0; margin-bottom: 6px; }
  .providers { display: flex; gap: 8px; }
  .provider { position: relative; flex: 1; text-align: center; padding: 8px; border: 1px solid var(--line); border-radius: 8px; cursor: pointer; font-size: 14px; }
  .provider input { position: absolute; opacity: 0; pointer-events: none; }
  .provider.on { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
  .provider:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .keyrow { display: flex; align-items: center; gap: 12px; }
  .field label { display: block; }
  .err, .note { margin: 0; font-size: 12px; }
  .err { color: var(--bad); }
  .note { color: var(--good); }
  .keyrow input#key { flex: 1; min-width: 0; font: inherit; font-family: ui-monospace, monospace; font-size: 13px; padding: 9px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg); color: var(--ink); }
  .actions { display: flex; gap: 8px; }
  .wrap > .card + .card { margin-top: 16px; }
  .tag { font-size: 12px; }
  .admin { margin: -8px 0 16px; font-size: 14px; display: flex; flex-wrap: wrap; gap: 4px 16px; }
  .legal { margin: 20px 0 0; font-size: 13px; }
  .legal a { color: var(--muted); }
  .effort { display: flex; align-items: flex-start; gap: 14px; }
  .slider { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  /* Track: chosen (accent), available (track), locked without an own key (hatched). */
  .effort input { width: 100%; margin: 0; appearance: none; -webkit-appearance: none; height: 22px; background: none; cursor: pointer; }
  .effort input::-webkit-slider-runnable-track { height: 6px; border-radius: 3px; background: linear-gradient(to right, var(--accent) 0 var(--fill), var(--track) var(--fill) var(--cap), transparent var(--cap)), repeating-linear-gradient(135deg, var(--line) 0 4px, transparent 4px 8px); }
  .effort input::-moz-range-track { height: 6px; border-radius: 3px; background: linear-gradient(to right, var(--accent) 0 var(--fill), var(--track) var(--fill) var(--cap), transparent var(--cap)), repeating-linear-gradient(135deg, var(--line) 0 4px, transparent 4px 8px); }
  .effort input::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -6px; border-radius: 50%; background: var(--accent); border: 2px solid var(--surface); box-shadow: 0 0 0 1px var(--accent); }
  .effort input::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: var(--accent); border: 2px solid var(--surface); box-shadow: 0 0 0 1px var(--accent); }
  .effort input:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; border-radius: 4px; }
  /* Numbers under the track, centered on the thumb's stops (9px in from each end). */
  .ticks { display: flex; justify-content: space-between; padding: 0 1px; font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
  .ticks span { width: 16px; text-align: center; }
  .ticks .locked { opacity: 0.45; }
  .effort output { line-height: 22px; min-width: 2ch; text-align: right; font-size: 20px; font-weight: 600; font-variant-numeric: tabular-nums; }
</style>
