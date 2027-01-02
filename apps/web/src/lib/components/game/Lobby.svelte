<script lang="ts">
  /** Before the game: who's in, their colors, and the host's settings (docs/change-of-state.md §4.1). */
  import { newGame, RULES, scienceCost, type Tier } from "@intellectify/game";
  import { loadCourse, loadQuestionIndex, type CourseBundle, type QuestionIndexEntry } from "$lib/content";
  import { loadCourseIndex } from "$lib/courses";
  import { fullGame, supplyOf, type LobbyView, type Scope } from "$lib/game/lobby";
  import type { DrawnMap } from "$lib/game/maps";
  import Avatar from "./Avatar.svelte";
  import Marker from "./Marker.svelte";
  import { PLAYER_LOOKS } from "./mapParts";
  import StillMap from "./StillMap.svelte";

  let { lobby, drawn, games = "/games", onchange, oncolor, onready, onleave }: {
    lobby: LobbyView;
    /** The map this many players get, or null when it has none yet. */
    drawn: DrawnMap | null;
    games?: string;
    onchange: (settings: Partial<Pick<LobbyView, "scope" | "forecasts">>) => void;
    oncolor: (look: number) => void;
    onready: (ready: boolean) => void;
    onleave: () => void;
  } = $props();
  const hosting = $derived(lobby.you === lobby.host);
  const me = $derived(lobby.people[lobby.you]!);
  const scope = $derived(lobby.scope);
  let courses = $state.raw<{ id: string; name: string }[]>([]);
  let course = $state.raw<CourseBundle | null>(null);
  let index = $state.raw<QuestionIndexEntry[] | null>(null);
  let copied = $state<"link" | "code" | null>(null);
  $effect(() => {
    void loadCourseIndex(fetch).then((l) => (courses = l));
  });
  $effect(() => {
    const id = scope.course;
    course = index = null;
    void Promise.all([loadCourse(fetch, id), loadQuestionIndex(fetch, id)]).then(([c, i]) => {
      if (id === lobby.scope.course) [course, index] = [c, i];
    });
  });
  const supply = $derived(index && supplyOf(index, scope));
  const total = $derived(supply ? supply[1] + supply[2] + supply[3] + supply[4] : 0);
  const few = $derived(!!supply && total < fullGame(Math.max(lobby.people.length, RULES.minPlayers)));
  const tiers: Tier[] = [1, 2, 3, 4];
  const set = (s: Partial<Scope>) => onchange({ scope: { ...scope, ...s } });
  const toggle = (id: string) => set({ picks: scope.picks.includes(id) ? scope.picks.filter((p) => p !== id) : [...scope.picks, id] });
  const missing = $derived(scope.by !== "course" && !scope.picks.length);
  const waiting = $derived(lobby.people.filter((p) => !p.ready).length);
  const taken = (look: number) => lobby.people.some((p, i) => p.look === look && i !== lobby.you);
  async function copy(what: "link" | "code") {
    await navigator.clipboard?.writeText(what === "code" ? lobby.code : `${location.origin}/games/join/${lobby.code}`).catch(() => {});
    copied = what;
    setTimeout(() => (copied = null), 1600);
  }
  const empty = $derived.by(() => {
    if (!drawn) return null;
    const s = newGame(drawn.map, drawn.map.starts.slice(0, 3), drawn.map.starts.slice(0, 3));
    for (const r of drawn.map.starts) [s.owner[r], s.troops[r]] = [null, 0];
    for (const c of drawn.map.cities) s.troops[c] = 0;
    return s;
  });
</script>

<div class="scroll">
  <div class="lobby">
    <header>
      <a class="back" href={games}>← Games</a>
      <h1>Lobby</h1>
      <div class="invite">
        <button class="code" title="Copy the code" onclick={() => copy("code")}>{copied === "code" ? "Copied" : lobby.code}</button>
        <button class="btn" onclick={() => copy("link")}>{copied === "link" ? "Copied" : "Copy invite link"}</button>
      </div>
    </header>

    <div class="cols">
      <section>
        <h2>Players <span class="muted">{lobby.people.length} of {RULES.maxPlayers}</span></h2>
        <ul class="people">
          {#each lobby.people as p, i (p.uid)}
            <li>
              <Avatar name={p.name} tier={p.level.tier.key} look={p.look} size={38} />
              <span class="name">{p.name}{#if i === lobby.host}<span class="muted">Host</span>{/if}</span>
              <Marker look={p.look} size={16} />
              <span class="state" class:ready={p.ready}>{p.ready ? "Ready" : "Not ready"}</span>
            </li>
          {/each}
          {#if lobby.people.length < RULES.minPlayers}<li class="muted open">{RULES.minPlayers - lobby.people.length} more to start</li>{/if}
        </ul>
        <h3>Your color</h3>
        <div class="colors" role="radiogroup" aria-label="Your color">
          {#each PLAYER_LOOKS as l, i}<button role="radio" aria-checked={me.look === i} aria-label={l.name} title={taken(i) ? undefined : l.name} disabled={taken(i)} onclick={() => oncolor(i)}><Marker look={i} size={23} /></button>{/each}
        </div>
      </section>

      <section>
        <h2>Settings</h2>
        <dl class="settings">
          <div><dt>Mode</dt><dd>Campaign</dd></div>
          <div>
            <dt>Questions</dt>
            <dd class="scope">
              <select disabled={!hosting} value={scope.course} aria-label="Course" onchange={(e) => onchange({ scope: { course: e.currentTarget.value, by: "course", picks: [] } })}>
                {#each courses as c (c.id)}<option value={c.id}>{c.name}</option>{:else}<option value={scope.course}>Loading</option>{/each}
              </select>
              <div class="pick" role="radiogroup" aria-label="How much of it">
                {#each [["course", "Whole course"], ["units", "Units"], ["sections", "Sections"]] as const as [by, label]}<button role="radio" aria-checked={scope.by === by} disabled={!hosting} onclick={() => scope.by !== by && set({ by, picks: [] })}>{label}</button>{/each}
              </div>
              {#if course && scope.by === "units"}
                <div class="checks">{#each course.units as u}<label><input type="checkbox" disabled={!hosting} checked={scope.picks.includes(String(u.number))} onchange={() => toggle(String(u.number))} />Unit {u.number}</label>{/each}</div>
              {:else if course && scope.by === "sections"}
                <div class="checks long">{#each course.units as u}<b>Unit {u.number}</b>{#each u.sections as x}<label><input type="checkbox" disabled={!hosting} checked={scope.picks.includes(`${u.number}/${x.id}`)} onchange={() => toggle(`${u.number}/${x.id}`)} />{x.name}</label>{/each}{/each}</div>
              {/if}
              {#if supply && !missing}
                <ul class="supply">{#each tiers as t}<li><span class="step s{t}">Tier {t}</span> <b>{supply[t]}</b></li>{/each}</ul>
                {#if few}<p class="warn">Too few questions for a full game</p>{/if}
              {:else if missing}<p class="warn">Pick at least one</p>{/if}
            </dd>
          </div>
          <div>
            <dt>Battle forecasts</dt>
            <dd><div class="pick" role="radiogroup" aria-label="Battle forecasts">{#each [true, false] as on}<button role="radio" aria-checked={lobby.forecasts === on} disabled={!hosting} onclick={() => onchange({ forecasts: on })}>{on ? "On" : "Off"}</button>{/each}</div></dd>
          </div>
        </dl>
      </section>

      <section>
        <h2>Map</h2>
        {#if drawn && empty}
          <div class="map"><StillMap state={empty} regions={drawn.regions} mountains={drawn.mountains} size={drawn.size} homes={drawn.map.starts} label="The {drawn.file.name} map" /></div>
          <dl class="facts">
            <div><dt>Name</dt><dd>{drawn.file.name}</dd></div>
            <div><dt>Regions</dt><dd>{Object.keys(drawn.regions).length}</dd></div>
            <div><dt>Cities</dt><dd>{drawn.map.cities.length}</dd></div>
            <div><dt>Scientific Revolution</dt><dd>{scienceCost(Math.max(3, lobby.people.length))} Insight</dd></div>
          </dl>
        {:else}<p class="muted">No map for {lobby.people.length} players yet</p>{/if}
      </section>
    </div>

    <footer>
      <button class="btn quiet" onclick={onleave}>Leave</button>
      <span class="muted">{lobby.people.length < RULES.minPlayers ? `${RULES.minPlayers - lobby.people.length} more to start` : waiting ? `${waiting} not ready` : "Starting"}</span>
      <button class="btn" class:primary={!me.ready} disabled={missing} onclick={() => onready(!me.ready)}>{me.ready ? "Not ready" : "Ready"}</button>
    </footer>
  </div>
</div>

<style>
  .scroll { position: absolute; inset: 0; overflow-y: auto; background: var(--bg); }
  .lobby { max-width: 1200px; margin: 0 auto; padding: 20px 24px 40px; }
  header { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; margin-bottom: 20px; }
  .back { color: var(--muted); text-decoration: none; font-weight: 500; }
  h1 { margin: 0; font-size: 32px; }
  .invite { justify-self: end; display: flex; gap: 8px; }
  .code { border: 1px dashed var(--edge); border-radius: 8px; background: none; color: var(--ink); min-width: 112px; padding: 6px 14px; font-weight: 600; font-size: 16px; letter-spacing: 0.1em; cursor: pointer; }
  .cols { display: grid; grid-template-columns: 1fr 1.25fr 1.15fr; gap: 16px; align-items: start; }
  section { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 16px 18px 18px; }
  h2 { margin: 0 0 12px; font-size: 20px; }
  h2 .muted { font: 400 13px var(--font-body); margin-left: 4px; }
  h3 { font: 500 13px var(--font-body); color: var(--muted); margin: 16px 0 6px; }
  .people { list-style: none; margin: 0; padding: 0; }
  .people li { display: flex; align-items: center; gap: 10px; padding: 7px 0; }
  .people li + li { border-top: 1px solid var(--line); }
  .name { flex: 1; font-weight: 600; }
  .name .muted { font-weight: 400; font-size: 12.5px; margin-left: 7px; }
  .state { min-width: 64px; text-align: right; font-size: 13px; color: var(--muted); }
  .ready { color: var(--good); font-weight: 600; }
  .colors { display: flex; flex-wrap: wrap; gap: 4px; }
  .colors button { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 9px; background: none; cursor: pointer; padding: 0; }
  .colors button[aria-checked="true"] { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
  .colors button:disabled { opacity: 0.22; cursor: default; }
  dl { margin: 0; }
  .settings { display: grid; gap: 15px; }
  dt { font-size: 13px; color: var(--muted); margin-bottom: 4px; }
  dd { margin: 0; font-weight: 500; }
  .scope { display: grid; gap: 9px; }
  select { font: inherit; width: 100%; color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; }
  .pick { display: inline-grid; grid-auto-flow: column; grid-auto-columns: 1fr; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
  .pick button { border: 0; background: none; color: var(--muted); padding: 6px 13px; font-weight: 500; font-size: 13.5px; cursor: pointer; }
  .pick button + button { border-left: 1px solid var(--line); }
  .pick button[aria-checked="true"] { background: var(--accent-soft); color: var(--accent); }
  .pick button:disabled { cursor: default; }
  .checks { display: flex; flex-wrap: wrap; gap: 6px 18px; font-weight: 400; }
  .long { display: grid; max-height: 210px; overflow-y: auto; border: 1px solid var(--line); border-radius: 8px; padding: 8px 12px; }
  .long b:not(:first-child) { margin-top: 6px; }
  .checks label { display: flex; align-items: center; gap: 7px; }
  .supply { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px 18px; font-size: 13.5px; }
  .supply b { font-variant-numeric: tabular-nums; }
  .warn { margin: 0; color: var(--step-4); font-size: 13.5px; }
  .map { background: var(--track); border-radius: 9px; padding: 8px; margin-bottom: 12px; }
  .facts { display: grid; gap: 5px; }
  .facts div { display: flex; justify-content: space-between; }
  .facts dt { margin: 0; }
  footer { position: sticky; bottom: 0; display: flex; align-items: center; gap: 16px; margin-top: 18px; padding: 12px 0; background: var(--bg); }
  footer span { margin-left: auto; }
  footer .btn:last-child { min-width: 130px; justify-content: center; padding: 10px 20px; }
</style>
