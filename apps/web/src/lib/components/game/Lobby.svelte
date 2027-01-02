<script lang="ts">
  import "./game.css";
  /** Before the game: who's in, their colors, and the host's settings (docs/change-of-state.md §4.1). */
  import { newGame, RULES, scienceCost, type Tier } from "@intellectify/game";
  import { loadCourse, loadQuestionIndex, type CourseBundle, type QuestionIndexEntry } from "$lib/content";
  import { loadCourseIndex } from "$lib/courses";
  import { fullGame, supplyOf, type LobbyView, type Scope } from "$lib/game/lobby";
  import type { DrawnMap } from "$lib/game/maps";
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

<div class="scroll plain">
  <div class="lobby">
    <header>
      <a class="back" href={games}>← Games</a>
      <h1>Lobby</h1>
      <button class="code" title="Copy the code" onclick={() => copy("code")}>{copied === "code" ? "Copied" : lobby.code}</button>
      <button class="btn" onclick={() => copy("link")}>{copied === "link" ? "Copied" : "Copy invite link"}</button>
    </header>

    <div class="cols">
      <section>
        <h2>Players <span class="muted">{lobby.people.length} of {RULES.maxPlayers}</span></h2>
        <ul class="people">
          {#each lobby.people as p, i (p.uid)}
            <li>
              <Marker look={p.look} />
              <span class="name">{p.name}{#if i === lobby.host}<span class="muted">Host</span>{/if}</span>
              {#if p.ready}<span class="muted">Ready</span>{/if}
            </li>
          {/each}
          {#if lobby.people.length < RULES.minPlayers}<li class="muted open">{RULES.minPlayers - lobby.people.length} more to start</li>{/if}
        </ul>
        <h3>Your color</h3>
        <div class="colors" role="radiogroup" aria-label="Your color">
          {#each PLAYER_LOOKS as l, i}<button role="radio" aria-checked={me.look === i} aria-label={l.name} title={taken(i) ? undefined : l.name} disabled={taken(i)} onclick={() => oncolor(i)}><Marker look={i} size={20} /></button>{/each}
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
              <div class="choice" role="radiogroup" aria-label="How much of it">
                {#each [["course", "Whole course"], ["units", "Units"], ["sections", "Sections"]] as const as [by, label]}<button role="radio" aria-checked={scope.by === by} disabled={!hosting} onclick={() => scope.by !== by && set({ by, picks: [] })}>{label}</button>{/each}
              </div>
              {#if course && scope.by === "units"}
                <div class="checks">{#each course.units as u}<label><input type="checkbox" disabled={!hosting} checked={scope.picks.includes(String(u.number))} onchange={() => toggle(String(u.number))} />Unit {u.number}</label>{/each}</div>
              {:else if course && scope.by === "sections"}
                <div class="checks long">{#each course.units as u}<b>Unit {u.number}</b>{#each u.sections as x}<label><input type="checkbox" disabled={!hosting} checked={scope.picks.includes(`${u.number}/${x.id}`)} onchange={() => toggle(`${u.number}/${x.id}`)} />{x.name}</label>{/each}{/each}</div>
              {/if}
              {#if supply && !missing}
                <ul class="supply">{#each tiers as t}<li>Tier {t} <b>{supply[t]}</b></li>{/each}</ul>
                {#if few}<p class="warn">Too few questions for a full game</p>{/if}
              {:else if missing}<p class="warn">Pick at least one</p>{/if}
            </dd>
          </div>
          <div>
            <dt>Battle forecasts</dt>
            <dd><div class="choice" role="radiogroup" aria-label="Battle forecasts">{#each [true, false] as on}<button role="radio" aria-checked={lobby.forecasts === on} disabled={!hosting} onclick={() => onchange({ forecasts: on })}>{on ? "On" : "Off"}</button>{/each}</div></dd>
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
  .lobby { max-width: 1120px; margin: 0 auto; padding: 24px 24px 40px; }
  header { display: flex; align-items: baseline; gap: 24px; margin-bottom: 40px; }
  .back { color: var(--muted); text-decoration: none; }
  h1 { margin: 0; font-size: 15px; }
  .code { margin-left: auto; border: 0; background: none; color: var(--ink); padding: 0; font-size: 24px; font-weight: 600; letter-spacing: 0.06em; cursor: pointer; }
  .cols { display: grid; grid-template-columns: 1fr 1.15fr 1.25fr; gap: 64px; align-items: start; }
  h2 { margin: 0 0 14px; font-size: 15px; }
  h2 .muted { font-weight: 400; margin-left: 4px; }
  h3 { font: 400 14px var(--font-body); color: var(--muted); letter-spacing: 0; margin: 24px 0 8px; }
  .people { list-style: none; margin: 0; padding: 0; }
  .people li { display: flex; align-items: center; gap: 9px; padding: 5px 0; }
  .name { flex: 1; }
  .name .muted { margin-left: 7px; }
  .colors { display: flex; gap: 8px; margin-left: -4px; }
  .colors button { display: grid; place-items: center; border: 0; border-bottom: 2px solid transparent; background: none; cursor: pointer; padding: 4px 3px; }
  .colors button[aria-checked="true"] { border-color: var(--ink); }
  .colors button:disabled { opacity: 0.18; cursor: default; }
  dl { margin: 0; }
  .settings { display: grid; gap: 22px; }
  dt { color: var(--muted); margin-bottom: 2px; }
  dd { margin: 0; }
  .scope { display: grid; gap: 12px; }
  select { font: inherit; width: 100%; color: var(--ink); }
  .checks { display: flex; flex-wrap: wrap; gap: 6px 18px; }
  .long { display: grid; max-height: 220px; overflow-y: auto; }
  .long b { font-weight: 500; }
  .long b:not(:first-child) { margin-top: 8px; }
  .checks label { display: flex; align-items: center; gap: 7px; }
  .supply { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 2px 18px; color: var(--muted); font-variant-numeric: tabular-nums; }
  .supply b { font-weight: 400; color: var(--ink); }
  .warn { margin: 0; color: var(--step-4); }
  .map { margin: 0 -6px 16px; }
  .facts { display: grid; gap: 4px; }
  .facts div { display: flex; justify-content: space-between; }
  .facts dt { margin: 0; }
  footer { position: sticky; bottom: 0; display: flex; align-items: baseline; gap: 20px; margin-top: 40px; padding: 14px 0; background: var(--bg); }
  footer span { margin-left: auto; }
  footer .btn:last-child { min-width: 110px; justify-content: center; }
</style>
