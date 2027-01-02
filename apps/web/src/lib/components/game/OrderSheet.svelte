<script lang="ts">
  /** The order being made: what it is, how many, and what it would do (docs/change-of-state.md §7.2, §7.3). */
  import { canBring, forecast, nameOf, reach, RULES, seats, type Order, type Region, type Seat } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { plural } from "$lib/game/view";
  import Stepper from "./Stepper.svelte";

  let { board }: { board: Board } = $props();
  const s = $derived(board.game);
  const sheet = $derived(board.sheet!);
  const d = $derived(sheet.draft);
  const techs = $derived(board.left.techs);
  const at = (r: Region) => nameOf(s, r);
  const troops = $derived("troops" in d ? d.troops : Math.max(1, board.most));

  type Choice = { kind: Order["kind"]; label: string; make: () => Order };
  const choices = $derived.by((): Choice[] => {
    const { from, to } = sheet;
    if (from && to) {
      const holder = s.owner[to] ?? null;
      const list: Choice[] = [
        { kind: "move", label: "Move", make: () => ({ kind: "move", from, to, troops }) },
        { kind: "support", label: "Support", make: () => ({ kind: "support", from, to, troops, who: backed(to)[0]?.seat ?? board.actor }) },
      ];
      if (techs.includes("Cannon") && holder !== null && holder !== board.actor) list.push({ kind: "bombard", label: "Bombard", make: () => ({ kind: "bombard", from, to, troops }) });
      return list;
    }
    if (to) {
      const list: Choice[] = [{ kind: "place", label: "Place", make: () => ({ kind: "place", at: to, troops: Math.max(1, Math.min(troops, board.left.reserve)) }) }];
      if (techs.includes("Star Forts") && s.cities.includes(to) && !s.forts.includes(to)) list.push({ kind: "fort", label: "Fort", make: () => ({ kind: "fort", at: to }) });
      if (techs.includes("Colonies") && !s.cities.includes(to) && !s.map.near[to]!.some((r) => s.cities.includes(r))) list.push({ kind: "colony", label: "Colony", make: () => ({ kind: "colony", at: to }) });
      return list;
    }
    return [];
  });
  const leaving = $derived(!sheet.from && sheet.to !== null && board.list.some((o) => "from" in o && o.from === sheet.to));

  /** Every army a support could back at a region: your own first, then whoever holds it, then whoever could attack. */
  function backed(to: Region): { seat: Seat; label: string }[] {
    const holder = s.owner[to] ?? null;
    const say = (q: Seat, what: string) => `${q === board.you ? "You" : board.view.people[q]!.name}, ${what}`;
    const out = [{ seat: board.actor, label: say(board.actor, holder === board.actor ? "holding" : "attacking") }];
    if (holder !== null && holder !== board.actor) out.push({ seat: holder, label: say(holder, "holding") });
    for (const q of seats(s)) if (q !== holder && q !== board.actor && s.players[q]!.out === null && canBring(s, q, to) > 0) out.push({ seat: q, label: say(q, "attacking") });
    return out;
  }
  const set = (n: number) => "troops" in d && board.draft({ ...d, troops: n });

  // What it would do, against what's visible.
  const lines = $derived.by((): { when: string; what: string; tone: "good" | "bad" | "" }[] => {
    if (!board.view.forecasts || board.suggesting || board.why || !("from" in d) || (d.kind === "support" && d.who !== board.you)) return [];
    const f = forecast(s, board.you, [...board.others, d], d.to);
    if (!f) return [];
    const place = at(d.to);
    const holder = s.owner[d.to] ?? null;
    const says = (o: { outcome: string; left: number; yours: boolean }) =>
      o.yours ? `You take ${place}, ${o.left} left` : o.outcome === "standoff" ? "Standoff" : o.outcome === "taken" ? `You lose the race for ${place}` : `${holder === null ? place : s.players[holder]!.name} holds, ${o.left} left`;
    return [
      { when: "If nobody else acts", what: says(f.quiet), tone: f.quiet.yours ? "good" : "bad" },
      ...(f.worst ? [{ when: `If ${s.players[f.worst.by]!.name} ${f.worst.by === holder ? `backs ${place}` : "attacks too"}`, what: says(f.worst), tone: (f.worst.yours ? "good" : "bad") as "good" | "bad" }] : []),
      ...f.open.filter((o) => o.at === d.from).map((o) => ({ when: `${at(o.at)} is left ${o.troops ? `with ${o.troops}` : "empty"}`, what: `${s.players[o.by]!.name} can bring ${o.brings}`, tone: "bad" as const })),
    ];
  });
  const title = $derived(sheet.who !== null ? `Gift to ${board.view.people[sheet.who]!.name}` : sheet.from ? `${at(sheet.from)} → ${at(sheet.to!)}` : at(sheet.to!));
  const cost = $derived(d.kind === "fort" ? RULES.fort.cost : d.kind === "colony" ? RULES.colony.cost : null);
  const far = $derived(!!sheet.from && !reach(s, board.actor, sheet.from, techs).has(sheet.to!));
</script>

<form class="sheet" aria-label="Order" onsubmit={(e) => { e.preventDefault(); board.accept(); }}>
  <header><h3>{title}</h3><button type="button" class="x" aria-label="Cancel" onclick={() => (board.sheet = null)}>×</button></header>
  {#if far}
    <p class="bad">Out of reach</p>
  {:else}
    {#if choices.length > 1}
      <div class="choice" role="radiogroup" aria-label="Order">
        {#each choices as c (c.kind)}<button type="button" role="radio" aria-checked={d.kind === c.kind} onclick={() => d.kind !== c.kind && board.draft(c.make())}>{c.label}</button>{/each}
      </div>
    {/if}
    {#if d.kind === "support"}
      <fieldset>
        <legend>Backing</legend>
        {#each backed(d.to) as b (b.seat)}<label><input type="radio" name="backing" checked={d.who === b.seat} onchange={() => d.kind === "support" && board.draft({ ...d, who: b.seat })} />{b.label}</label>{/each}
      </fieldset>
    {/if}
    {#if "troops" in d}<Stepper label="Troops" value={d.troops} max={board.most} onchange={set} />
    {:else if cost}<p class="cost"><span class="muted">Cost</span> {plural(cost, "troop")} from your reserve</p>{/if}
    {#if board.why}<p class="bad" role="alert">{board.why}</p>{/if}
    {#if lines.length}<dl>{#each lines as l}<div><dt>{l.when}</dt><dd class={l.tone}>{l.what}</dd></div>{/each}</dl>{/if}
    <div class="foot">
      <!-- svelte-ignore a11y_autofocus -->
      <button class="btn primary" disabled={!!board.why} autofocus>{sheet.index === null ? "Add order" : "Save"}</button>
      {#if sheet.index !== null}<button type="button" class="btn quiet" onclick={() => board.remove(sheet.index!)}>Remove</button>{/if}
      {#if leaving}<button type="button" class="btn quiet" title="Removes this region's orders" onclick={() => board.holdAll(sheet.to!)}>Hold</button>{/if}
    </div>
  {/if}
</form>

<style>
  .sheet { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 12px 16px 16px; width: 268px; background: var(--ink); color: var(--bg); --edge: var(--bg); --bad: var(--bg); }
  .sheet :global(input[type="range"]) { accent-color: var(--bg); }
  .sheet :global(input.n) { font-size: 34px; width: 52px; }
  header { display: flex; align-items: baseline; }
  h3 { flex: 1; margin: 0; font-size: 22px; }
  fieldset { border: 0; margin: 0; padding: 0; display: grid; gap: 4px; }
  legend { padding: 0; margin-bottom: 3px; }
  label { display: flex; align-items: center; gap: 7px; cursor: pointer; }
  label input { accent-color: var(--bg); }
  p { margin: 0; }
  dl { margin: 0; display: grid; gap: 6px; line-height: 1.25; }
  dt { font-style: italic; }
  dd { margin: 0; font-weight: 600; }
  .foot { display: flex; align-items: baseline; gap: 18px; }
  .foot .btn.primary { background: var(--bg); color: var(--ink); }
</style>
