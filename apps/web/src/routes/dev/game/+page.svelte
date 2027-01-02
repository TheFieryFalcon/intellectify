<script lang="ts">
  import { fillServed, pickWords } from "@intellectify/content/template";
  /** Every Change of State screen with a made-up game, to look at and try (docs/change-of-state.md). Nothing is saved. */
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import GameBoard from "$lib/components/game/GameBoard.svelte";
  import GamesList from "$lib/components/game/GamesList.svelte";
  import LineUp from "$lib/components/game/LineUp.svelte";
  import Lobby from "$lib/components/game/Lobby.svelte";
  import Replay from "$lib/components/game/Replay.svelte";
  import Result from "$lib/components/game/Result.svelte";
  import Victory from "$lib/components/game/Victory.svelte";
  import { loadIndexedQuestion, loadQuestionIndex, loadWords, wordLists, type QuestionT } from "$lib/content";
  import type { LobbyView } from "$lib/game/lobby";
  import { missedTurns } from "$lib/game/missed.svelte";
  import { mapFor } from "$lib/game/maps";
  import { awards } from "$lib/game/record";
  import { MORE_PEOPLE, PEOPLE, SAMPLE_TURN, sampleGame, sampleView, STRAIT, TOP_PEOPLE } from "$lib/game/sample";
  import type { Person } from "$lib/game/view";
  import { SampleTable } from "$lib/game/sampleTable.svelte";
  import { seenTips } from "$lib/game/tips.svelte";
  import SampleStarts from "./SampleStarts.svelte";

  const SCREENS = [
    ["games", "Games List"], ["lobby", "Lobby"], ["lobby-5", "Lobby, 5 Players"], ["lobby-7", "Lobby, 7 Players"], ["line-up", "Line-up, 4 Players"], ["line-up-7", "Line-up, 7 Players"], ["line-up-top", "Line-up, High Levels"], ["starts", "Starts"], ["tie", "Starts with a Tie"], ["starts-5", "Starts, 5 Players"], ["starts-7", "Starts, 7 Players"],
    ["turn", "Your Turn"], ["orders", "Giving Orders"], ["fall", "A Fall, Late On"], ["orders-5", "Giving Orders, 5 Players"], ["orders-7", "Giving Orders, 7 Players"], ["replay", "What Happened"], ["broken", "What Happened, Alliance Broken"], ["away", "What Happened, 3 Turns"], ["victory", "Victory"], ["result", "Result"], ["missed", "Missed Turn, Any Page"],
  ] as const;
  type Screen = (typeof SCREENS)[number][0];
  const screen = $derived((SCREENS.find(([id]) => id === page.url.searchParams.get("screen"))?.[0] ?? "games") as Screen);
  const show = (id: Screen) => goto(`/dev/game?screen=${id}`, { keepFocus: true });
  const at = $derived(SCREENS.findIndex(([id]) => id === screen));

  const ALL = [...PEOPLE, ...MORE_PEOPLE];
  /** A bigger table, for the screens that have one. */
  // Their seeds are games where nobody is out yet and you hold a few cities.
  const big = $derived(screen.endsWith("-5") ? ALL.slice(0, 5) : screen.endsWith("-7") ? ALL : null);
  const log = sampleGame();
  const end = log.at(-1)!.after;
  const LATE = Math.min(log.length - 2, 19);
  const ordering = { supply: { step: "done" } } as const;
  const table = $derived(
    new SampleTable(
      big && screen.startsWith("orders") ? { ...sampleView(sampleGame(big.length === 5 ? 65 : 58, big), LATE - 3, big), ...ordering, submitted: [1, 2, 3, 4], skipVotes: {}, typing: [] } : screen === "orders" ? { ...sampleView(log), ...ordering } : screen === "fall" ? { ...sampleView(log, LATE), ...ordering, messages: [], submitted: [1], hours: 3, skipVotes: {} } : sampleView(log),
    ),
  );

  const seated = (people: Person[]) => people.map((p, i) => ({ ...p, ready: i === 2 }));
  let lobby = $state<LobbyView>({ code: "K7Q2PX", you: 0, host: 0, people: seated(PEOPLE), scope: { course: "specialist", by: "course", picks: [] }, forecasts: true, map: null });
  $effect(() => void (lobby.people = seated(screen.startsWith("lobby") && big ? big : PEOPLE)));
  const unready = () => lobby.people.map((p) => ({ ...p, ready: false }));

  let question = $state.raw<QuestionT | null>(null);
  $effect(() => {
    const s = table.view.supply;
    if (s.step === "choose") return void (question = null);
    if (s.step !== "question" || question) return;
    void loadQuestionIndex(fetch, "specialist").then(async (l) => {
      const pool = l.filter((q) => q.tier === s.tier && q.kind === "auto" && q.pool === "practice" && !q.calculator);
      const [q] = await Promise.all([loadIndexedQuestion(fetch, "specialist", pool[Math.floor(Math.random() * pool.length)]!), loadWords(fetch)]);
      question = q && fillServed(q, q.variants?.length ? 0 : null, pickWords(q.words, wordLists()), wordLists());
    });
  });
  // The site's layout shows this one, as it will on every page.
  $effect(() => {
    if (screen !== "missed") return;
    missedTurns.tell([{ game: `sample ${Date.now()}`, turn: 7, missed: 2, rivals: ["Bo", "Dev", "Eve", "Finn", "Gia"], href: "/dev/game?screen=turn" }]);
    return () => missedTurns.tell([]);
  });
  const list = [
    { id: "a", people: PEOPLE, turn: SAMPLE_TURN, turns: 35, place: 2, status: { kind: "you" as const } },
    { id: "b", people: [PEOPLE[0]!, PEOPLE[2]!, MORE_PEOPLE[0]!], turn: 3, turns: 35, place: 1, status: { kind: "waiting" as const, names: ["Cal"] } },
    { id: "c", people: [PEOPLE[0]!, PEOPLE[1]!, PEOPLE[3]!, ...MORE_PEOPLE], turn: 7, turns: 35, place: 5, missed: 1, status: { kind: "you" as const } },
    { id: "d", people: [PEOPLE[0]!, PEOPLE[3]!], turn: null, turns: 35, place: null, status: { kind: "lobby" as const } },
    { id: "e", people: PEOPLE, turn: log.length - 1, turns: 35, place: end.result!.places[0]!, status: { kind: "finished" as const } },
  ];
  const answers = [{ asked: 34, right: 24, hard: 2 }, { asked: 33, right: 19, hard: 5 }, { asked: 28, right: 18, hard: 1 }, { asked: 30, right: 15, hard: 0 }];
  const ratings = end.result!.places.map((p) => [22, 7, -8, -21][p - 1]!);
</script>

<svelte:head><title>Game Screens</title><meta name="robots" content="noindex" /></svelte:head>

<div class="dev">
  <nav aria-label="Screens">
    <button onclick={() => show(SCREENS[(at + SCREENS.length - 1) % SCREENS.length]![0])} aria-label="Previous screen">‹</button>
    <select value={screen} aria-label="Screen" onchange={(e) => show(e.currentTarget.value as Screen)}>{#each SCREENS as [id, name]}<option value={id}>{name}</option>{/each}</select>
    <button onclick={() => show(SCREENS[(at + 1) % SCREENS.length]![0])} aria-label="Next screen">›</button>
    <span>Sample game, nothing is saved</span>
    <button class="tips" onclick={() => seenTips.reset()}>Show tips again</button>
  </nav>
  <div class="screen">
    {#key screen}
      {#if screen === "games" || screen === "missed"}<div class="scroll"><GamesList games={list} onnew={() => show("lobby")} onopen={(g) => show(g.status.kind === "lobby" ? "lobby" : g.status.kind === "finished" ? "result" : "turn")} /></div>
      {:else if screen.startsWith("lobby")}
        <Lobby {lobby} games="/dev/game?screen=games" onchange={(c) => (lobby = { ...lobby, ...c, people: unready() })} oncolor={(look) => (lobby = { ...lobby, people: lobby.people.map((p, i) => (i === 0 ? { ...p, look } : p)) })} onready={(ready) => (lobby = { ...lobby, people: lobby.people.map((p, i) => (i === 0 ? { ...p, ready } : p)) })} onleave={() => show("games")} />
      {:else if screen === "line-up"}<LineUp people={PEOPLE} map="Strait" ondone={() => {}} />
      {:else if screen === "line-up-7"}<LineUp people={ALL} map="Continents" ondone={() => {}} />
      {:else if screen === "line-up-top"}<LineUp people={TOP_PEOPLE} map="Strait" ondone={() => {}} />
      {:else if screen === "starts"}<SampleStarts ondone={() => show("turn")} />
      {:else if screen === "tie"}<SampleStarts tie ondone={() => show("turn")} />
      {:else if big && screen.startsWith("starts")}<SampleStarts people={big} ondone={() => show(screen === "starts-5" ? "orders-5" : "orders-7")} />
      {:else if screen === "replay"}<Replay turns={[log[SAMPLE_TURN - 1]!]} people={PEOPLE} you={0} drawn={STRAIT} onclose={() => show("turn")} />
      {:else if screen === "broken"}<Replay turns={[log[SAMPLE_TURN - 1]!]} people={PEOPLE} you={2} drawn={STRAIT} onclose={() => show("turn")} />
      {:else if screen === "away"}<Replay turns={log.slice(SAMPLE_TURN - 3, SAMPLE_TURN)} people={PEOPLE} you={0} drawn={STRAIT} onclose={() => show("turn")} />
      {:else if screen === "victory"}<Victory winners={end.result!.winners.map((q) => PEOPLE[q]!)} how={end.result!.how} onclose={() => show("result")} />
      {:else if screen === "result"}<Result {log} people={PEOPLE} you={0} {ratings} awards={awards(log, answers)} drawn={STRAIT} games="/dev/game?screen=games" onrematch={() => show("lobby")} />
      {:else}
        <GameBoard view={table.view} actions={table} drawn={mapFor(table.view.people.length)} {question} result={{ theta: 1412, deltaTheta: table.view.supply.step === "answered" && table.view.supply.correct ? 14 : -9, rankBefore: 3, rankAfter: 3, xp: table.view.supply.step === "answered" && table.view.supply.correct ? 24 : 0 }} games="/dev/game?screen=games" onreplay={() => show("replay")} />
      {/if}
    {/key}
  </div>
</div>

<style>
  .dev { position: fixed; inset: 0; z-index: 30; display: flex; flex-direction: column; background: var(--bg); }
  nav { flex: none; display: flex; align-items: center; gap: 4px; height: 30px; padding: 0 8px; background: #16181d; color: #fff; font-size: 12.5px; }
  nav button, select { border: 0; background: none; color: inherit; cursor: pointer; padding: 2px 8px; font: inherit; }
  nav option { color: var(--ink); background: var(--surface); }
  nav span { margin-left: 10px; opacity: 0.7; }
  .tips { margin-left: auto; }
  .screen { position: relative; flex: 1; min-height: 0; }
  .scroll { position: absolute; inset: 0; overflow-y: auto; }
</style>
