<script lang="ts">
  import "./game.css";
  /** Before the game: who's in, their colors, and the host's settings (docs/change-of-state.md §4.1). */
  import { newGame, RULES, scienceCost, type Tier } from "@intellectify/game";
  import { loadCourse, loadQuestionIndex, type CourseBundle, type QuestionIndexEntry } from "$lib/content";
  import { loadCourseIndex } from "$lib/courses";
  import { fullGame, supplyOf, switchScope, type LobbyView, type Scope, type Ticked } from "$lib/game/lobby";
  import { mapFor, MAPS } from "$lib/game/maps";
  import Avatar from "./Avatar.svelte";
  import { lookColor, markerPath, PLAYER_LOOKS } from "./mapParts";
  import StillMap from "./StillMap.svelte";

  let { lobby, games = "/games", onchange, oncolor, onready, onleave }: {
    lobby: LobbyView;
    games?: string;
    onchange: (settings: Partial<Pick<LobbyView, "scope" | "forecasts" | "map">>) => void;
    oncolor: (look: number) => void;
    onready: (ready: boolean) => void;
    onleave: () => void;
  } = $props();
  const hosting = $derived(lobby.you === lobby.host);
  const me = $derived(lobby.people[lobby.you]!);
  const scope = $derived(lobby.scope);
  const drawn = $derived(mapFor(lobby.people.length, lobby.map));
  const short = $derived(drawn.file.players[0] - lobby.people.length);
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
  /** What's been ticked, by course, for going back to. */
  const ticked: Ticked = {};
  const switchTo = (to: Partial<Pick<Scope, "course" | "by">>) => onchange({ scope: switchScope(scope, to, ticked) });
  const missing = $derived(scope.by !== "course" && !scope.picks.length);
  const waiting = $derived(lobby.people.filter((p) => !p.ready).length);
  const taken = (look: number) => lobby.people.some((p, i) => p.look === look && i !== lobby.you);
  async function copy(what: "link" | "code") {
    await navigator.clipboard?.writeText(what === "code" ? lobby.code : `${location.origin}/games/join/${lobby.code}`).catch(() => {});
    copied = what;
    setTimeout(() => (copied = null), 1600);
  }
  const empty = $derived.by(() => {
    const s = newGame(drawn.map, drawn.map.starts.slice(0, 3), drawn.map.starts.slice(0, 3));
    for (const r of drawn.map.starts) [s.owner[r], s.troops[r]] = [null, 0];
    for (const c of drawn.map.cities) s.troops[c] = 0;
    return s;
  });
</script>

<div class="lobby plain" style:--me={lookColor(me.look)}>
  <section class="who" aria-label="Players">
    <ul>
      {#each lobby.people as p, i (p.uid)}
        <li class="block" style:--c={lookColor(p.look)}><Avatar name={p.name} tier={p.level.tier.key} look={p.look} size={44} on /><div><b>{p.name}</b><span>{[i === lobby.host && "Host", p.ready && "Ready"].filter(Boolean).join(", ")}</span></div></li>
      {/each}
      {#if short > 0}<li class="open">{short} more to start</li>{/if}
    </ul>
    <div class="colors" role="radiogroup" aria-label="Your color">
      {#each PLAYER_LOOKS as l, i}{#if !taken(i) || me.look === i}<button role="radio" aria-checked={me.look === i} aria-label={l.name} title={l.name} style:--c={lookColor(i)} onclick={() => oncolor(i)}><svg viewBox="-36 -36 72 72" aria-hidden="true"><path d={markerPath(i)} /></svg></button>{/if}{/each}
    </div>
  </section>
  <div class="rest">
    <header class="bar">
      <a class="back" href={games}>← Games</a>
      <div class="title"><h1>Lobby</h1><span class="muted">{lobby.people.length} of {RULES.maxPlayers} players</span></div>
      <button class="btn" onclick={() => copy("link")}>{copied === "link" ? "Copied" : "Copy invite link"}</button>
    </header>
    <button class="code" title="Copy the code" onclick={() => copy("code")}>{copied === "code" ? "Copied" : lobby.code}</button>

    <div class="cols">
      <section>
        <h2>Settings</h2>
        <dl class="settings">
          <div><dt>Mode</dt><dd>Campaign</dd></div>
          <div>
            <dt>Questions</dt>
            <dd class="scope">
              <select disabled={!hosting} value={scope.course} aria-label="Course" onchange={(e) => switchTo({ course: e.currentTarget.value })}>
                {#each courses as c (c.id)}<option value={c.id}>{c.name}</option>{:else}<option value={scope.course}>Loading</option>{/each}
              </select>
              <div class="choice" role="radiogroup" aria-label="How much of it">
                {#each [["course", "Whole course"], ["units", "Units"], ["sections", "Sections"]] as const as [by, label]}<button role="radio" aria-checked={scope.by === by} disabled={!hosting} onclick={() => scope.by !== by && switchTo({ by })}>{label}</button>{/each}
              </div>
              {#if course && scope.by === "units"}
                <div class="checks">{#each course.units as u}<label><input type="checkbox" disabled={!hosting} checked={scope.picks.includes(String(u.number))} onchange={() => toggle(String(u.number))} />Unit {u.number}</label>{/each}</div>
              {:else if course && scope.by === "sections"}
                <div class="checks long">{#each course.units as u}<div><b>Unit {u.number}</b>{#each u.sections as x}<label><input type="checkbox" disabled={!hosting} checked={scope.picks.includes(`${u.number}/${x.id}`)} onchange={() => toggle(`${u.number}/${x.id}`)} />{x.name}</label>{/each}</div>{/each}</div>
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
        <div class="choice maps" role="radiogroup" aria-label="Map">
          {#each MAPS as { file } (file.id)}
            {@const full = lobby.people.length > file.players[1]}
            <button role="radio" class:full aria-checked={file === drawn.file} disabled={!hosting || full} title={full ? `Up to ${file.players[1]} players` : null} onclick={() => onchange({ map: file.id })}>{file.name}</button>
          {/each}
        </div>
        <div class="map"><StillMap state={empty} regions={drawn.regions} mountains={drawn.mountains} size={drawn.size} homes={drawn.map.starts} names={false} sea label="The {drawn.file.name} map" /></div>
        <dl class="facts">
          <div><dt>Players</dt><dd>{drawn.file.players[0]}–{drawn.file.players[1]}</dd></div>
          <div><dt>Regions</dt><dd>{Object.keys(drawn.regions).length}</dd></div>
          <div><dt>Cities</dt><dd>{drawn.map.cities.length}</dd></div>
          <div><dt>Scientific Revolution</dt><dd>{scienceCost(Math.max(drawn.file.players[0], lobby.people.length))} Insight</dd></div>
        </dl>
      </section>
    </div>

    <footer>
      <button class="btn quiet" onclick={onleave}>Leave</button>
      <span>{short > 0 ? `${short} more to start` : waiting ? `${waiting} not ready` : "Starting"}</span>
      <button class="btn" class:primary={!me.ready} disabled={missing} onclick={() => onready(!me.ready)}>{me.ready ? "Not ready" : "Ready"}</button>
    </footer>
  </div>
</div>

<style>
  .lobby { position: absolute; inset: 0; display: grid; grid-template-columns: minmax(240px, 27%) minmax(0, 1fr); background: var(--bg); }
  .who { display: flex; flex-direction: column; min-height: 0; }
  .who ul { flex: 1; list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; min-height: 0; overflow-y: auto; }
  .who li { flex: 1 0 auto; padding: 14px 20px; display: flex; gap: 14px; align-items: center; }
  .who li b { display: block; font-size: 18px; line-height: 1.4; font-weight: 600; }
  .who li div span { font-size: 15px; }
  .who .open { background: var(--region); }
  .colors { flex: none; display: flex; height: 52px; }
  .colors button { flex: 1; display: grid; place-items: center; border: 0; padding: 0; background: var(--c); cursor: pointer; }
  .colors svg { width: 24px; height: 24px; fill: var(--bg); opacity: 0; }
  .colors button:is([aria-checked="true"], :hover, :focus-visible) svg { opacity: 1; }
  .rest { display: flex; flex-direction: column; min-height: 0; overflow-y: auto; }
  h1 { margin: 0; font-size: 24px; }
  .code { align-self: start; border: 0; background: none; color: inherit; padding: 0 20px; margin: 20px 0 32px; font: 600 40px/1.1 var(--font-body); letter-spacing: 0.04em; cursor: pointer; }
  .code:hover { text-decoration: underline; text-decoration-thickness: 2px; }
  .cols { flex: 1; display: grid; grid-template-columns: 1fr 1.1fr; gap: 40px; padding: 0 20px 24px; align-items: start; }
  h2 { margin: 0 0 12px; font-size: 18px; }
  dl { margin: 0; }
  .settings { display: grid; gap: 20px; }
  .settings dt { margin-bottom: 4px; }
  dt { color: var(--muted); }
  dd { margin: 0; }
  .scope { display: grid; gap: 12px; }
  .scope select { margin-left: -4px; width: calc(100% + 4px); }
  select { font: inherit; width: 100%; }
  .checks { display: flex; flex-wrap: wrap; gap: 4px 18px; }
  .long { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 20px; align-items: start; }
  .long div { display: grid; gap: 4px; }
  .long.checks label { align-items: flex-start; line-height: 1.4; }
  .long input { margin-top: 3px; }
  .long b { font-weight: 600; }
  .checks label { display: flex; align-items: center; gap: 7px; }
  .supply { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0 16px; }
  .warn { margin: 0; color: var(--bad); }
  .maps { margin-bottom: 16px; }
  .maps button.full { color: var(--muted); }
  .map { max-width: 350px; margin: 0 0 12px; }
  .facts { display: flex; flex-wrap: wrap; gap: 4px 20px; }
  .facts div { display: flex; gap: 6px; }
  footer { flex: none; position: sticky; bottom: 0; display: flex; align-items: center; gap: 20px; padding-left: 20px; background: var(--bg); }
  footer span { margin-left: auto; }
  footer .btn:last-child { align-self: stretch; min-width: 270px; min-height: 56px; align-items: center; justify-content: flex-start; padding: 0 20px; font-size: 18px; line-height: 1.4; }
  footer .btn.primary { background: var(--me); color: var(--bg); font-weight: 600; }
</style>
