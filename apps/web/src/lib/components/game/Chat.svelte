<script lang="ts">
  /** Chat with the table, one player, or a group, with suggested orders (docs/change-of-state.md §8). */
  import { checkOrders, nameOf, seats, type Region } from "@intellectify/game";
  import { seatsOf, type Board } from "$lib/game/board.svelte";
  import { orderLabel, type Message, type Suggested } from "$lib/game/view";
  import Marker from "./Marker.svelte";

  let { board, tall, ontall }: { board: Board; tall: boolean; ontall: () => void } = $props();
  const MOST = 500;
  let text = $state("");
  let adding = $state(false);
  let chosen = $state<number[]>([]);
  let list = $state<HTMLElement | null>(null);
  let field = $state<HTMLTextAreaElement | null>(null);
  let failed = $state<{ id: number; why: string } | null>(null);
  let added = $state.raw<number[]>([]);
  const s = $derived(board.game);
  const to = $derived(seatsOf(board.thread));
  const messages = $derived(board.messagesIn(board.thread));
  const typing = $derived(board.view.typing.filter((q) => to?.includes(q)));

  $effect(() => {
    void messages.length;
    void tall;
    board.read(board.thread);
    if (list) list.scrollTop = list.scrollHeight;
  });

  // Names of places become links to the map, whichever name they went by.
  const places = $derived(new Map(Object.keys(s.map.names).flatMap((r) => [s.map.names[r]!, s.map.cityNames?.[r]].filter((n): n is string => !!n).map((n) => [n.toLowerCase(), r] as const))));
  const pattern = $derived(new RegExp(`\\b(${[...places.keys()].sort((a, b) => b.length - a.length).join("|")})\\b`, "gi"));
  const pieces = (t: string) => t.split(pattern).map((x) => ({ x, r: places.get(x.toLowerCase()) ?? null }));
  const word = $derived(/([A-Za-z]{3,})$/.exec(text)?.[1]?.toLowerCase() ?? null);
  const match = $derived.by(() => {
    if (!word || places.has(word)) return null;
    const hit = [...places].find(([n]) => n.startsWith(word));
    return hit ? { r: hit[1], name: nameOf(s, hit[1]).toLowerCase().startsWith(word) ? nameOf(s, hit[1]) : hit[0][0]!.toUpperCase() + hit[0].slice(1) } : null;
  });
  const finish = () => {
    if (!match || !word) return;
    text = `${text.slice(0, -word.length)}${match.name} `;
    field?.focus();
  };
  function send() {
    const t = text.trim();
    if (!t && !board.attached.length) return;
    board.do.send(to, t, board.attached);
    text = "";
    board.attached = [];
  }
  function key(e: KeyboardEvent) {
    if (e.key === "Tab" && match) {
      e.preventDefault();
      finish();
    } else if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }
  const showing = (m: Message) => board.ghosts.length > 0 && board.ghosts === m.orders;
  function add(m: Message) {
    const why = board.adopt(m.orders!);
    failed = why ? { id: m.id, why } : null;
    if (!why) added = [...added, m.id];
  }
  const owner = (m: { from: number | null }, o: Suggested) => (o.seat === board.you ? "You" : o.seat === m.from ? "Me" : board.view.people[o.seat]!.name);
  const works = (o: Suggested) => o.seat !== board.you || checkOrders(s, board.you, [o.order])[0] === null;
  const go = (r: Region) => (board.selected = r);
</script>

{#snippet orders(from: number | null, l: Suggested[])}
  <ul class="orders">
    {#each l as o}
      {@const x = orderLabel(s, o.order, board.you)}
      <li><span class="muted">{from === board.you ? (o.seat === board.you ? "Me" : board.view.people[o.seat]!.name) : owner({ from }, o)}</span><span>{x.what}{x.count ? ` ${x.count}` : ""}</span><span>{x.where}</span></li>
    {/each}
  </ul>
{/snippet}

<section class="chat" aria-label="Chat">
  <div class="tabs" role="tablist">
    <div class="scroll">
      {#each board.threads as t (t)}
        <span class="tab" class:on={t === board.thread}>
          <button role="tab" aria-selected={t === board.thread} onclick={() => { board.thread = t; adding = false; }}>{board.threadName(t)}{#if board.unread.has(t) && t !== board.thread}<i class="dot" aria-label="New message"></i>{/if}</button>
          {#if t !== "table" && t === board.thread}<button class="x" aria-label="Close this chat" onclick={() => board.closeThread(t)}>×</button>{/if}
        </span>
      {/each}
      <button class="plus" aria-label="New chat" aria-expanded={adding} onclick={() => { adding = !adding; chosen = []; }}>+</button>
    </div>
    <button class="grow" aria-label={tall ? "Shrink chat" : "Expand chat"} onclick={ontall}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={tall ? "M3 6L8 11L13 6" : "M3 10L8 5L13 10"} /></svg></button>
  </div>
  {#if adding}
    <div class="pick">
      {#each seats(s).filter((q) => q !== board.you) as q}
        <label><input type="checkbox" value={q} bind:group={chosen} /><Marker look={board.look(q)} />{board.view.people[q]!.name}</label>
      {/each}
      <button class="btn primary" disabled={!chosen.length} onclick={() => { board.openThread(chosen); adding = false; }}>Open chat</button>
    </div>
  {:else}
    <div class="messages" bind:this={list} role="log" aria-live="polite">
      {#each messages as m, i (m.id)}
        {#if m.from === null}<p class="note muted">{m.text}</p>
        {:else}
          <div class="message" class:mine={m.from === board.you}>
            {#if messages[i - 1]?.from !== m.from}<span class="from"><Marker look={board.look(m.from)} size={12} />{board.name(m.from)}</span>{/if}
            {#if m.text}<p>{#each pieces(m.text) as x}{#if x.r}<button class="link" onclick={() => go(x.r!)}>{x.x}</button>{:else}{x.x}{/if}{/each}</p>{/if}
            {#if m.orders?.length}
              <div class="suggested">
                {@render orders(m.from, m.orders)}
                <div class="do">
                  <button class="btn" aria-pressed={showing(m)} onclick={() => (board.ghosts = showing(m) ? [] : m.orders!)}>{showing(m) ? "Hide from map" : "Show on map"}</button>
                  {#if m.from !== board.you && m.orders.some((o) => o.seat === board.you)}
                    <button class="btn" disabled={!board.ordering || added.includes(m.id)} title={board.ordering ? undefined : "Opens with your orders"} onclick={() => add(m)}>{added.includes(m.id) ? "Added" : "Add to my orders"}</button>
                  {/if}
                </div>
                {#if failed?.id === m.id}<p class="bad" role="alert">{failed.why}</p>{/if}
                {#if !m.orders.every(works)}<p class="muted">Can't work now</p>{/if}
              </div>
            {/if}
          </div>
        {/if}
      {:else}<p class="note muted">No messages yet</p>{/each}
      {#each typing as q}<p class="typing muted">{board.view.people[q]!.name} is typing…</p>{/each}
    </div>
    <form onsubmit={(e) => { e.preventDefault(); send(); }}>
      {#if board.attached.length}<div class="suggested">{@render orders(board.you, board.attached)}<div class="do"><button type="button" class="btn link" onclick={() => board.suggest(to, board.attached)}>Change</button><button type="button" class="btn link" onclick={() => (board.attached = [])}>Remove</button></div></div>{/if}
      {#if match}<button type="button" class="match" onclick={finish}>{match.name} <kbd>Tab</kbd></button>{/if}
      <textarea rows="1" maxlength={MOST} placeholder="Message {board.threadName(board.thread)}" aria-label="Message {board.threadName(board.thread)}" bind:value={text} bind:this={field} onkeydown={key}></textarea>
      <button type="button" class="btn" title="Suggest orders on the map" onclick={() => board.suggest(to, board.attached)}>Order</button>
      <button class="btn primary" disabled={!text.trim() && !board.attached.length}>Send</button>
    </form>
  {/if}
</section>

<style>
  form:not(:focus-within) .match { display: none; }
  .chat { height: 100%; display: flex; flex-direction: column; min-height: 0; }
  .tabs { flex: none; display: flex; border-bottom: 1px solid var(--line); }
  .scroll { flex: 1; display: flex; overflow-x: auto; scrollbar-width: none; }
  .tab { display: inline-flex; align-items: center; border-bottom: 2px solid transparent; flex: none; }
  .tab.on { border-color: var(--accent); }
  .tabs button { border: 0; background: none; color: var(--muted); padding: 8px 9px; cursor: pointer; font-weight: 500; font-size: 13px; }
  .tab.on button:first-child { color: var(--ink); }
  .tabs button:hover { color: var(--ink); }
  .tabs .x { padding: 4px 8px 4px 0; }
  .dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); margin-left: 5px; vertical-align: 2px; }
  .grow svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.8; }
  .messages { flex: 1; overflow-y: auto; padding: 8px 12px; display: flex; flex-direction: column; gap: 5px; font-size: 13.5px; line-height: 1.42; }
  .messages > :first-child { margin-top: auto; }
  .message p { margin: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
  .from { display: flex; align-items: center; gap: 5px; font-weight: 600; font-size: 12.5px; margin-top: 3px; }
  .note, .typing { margin: 0; font-size: 12.5px; }
  .note { text-align: center; }
  .link { border: 0; background: none; padding: 0; color: var(--accent); cursor: pointer; font: inherit; }
  .link:hover { text-decoration: underline; }
  .suggested { border: 1px solid var(--line); border-radius: 8px; background: var(--region); padding: 7px 9px; margin-top: 4px; }
  .suggested > p { margin: 5px 0 0; font-size: 12.5px; }
  .bad { color: var(--bad); }
  .orders { list-style: none; margin: 0; padding: 0; font-size: 12.5px; }
  .orders li { display: grid; grid-template-columns: 38px auto 1fr; gap: 8px; padding: 1px 0; }
  .orders li span:last-child { text-align: right; }
  .do { display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap; }
  .do .btn:not(.link) { padding: 3px 9px; font-size: 12.5px; }
  .do .btn[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
  form { flex: none; position: relative; display: flex; flex-wrap: wrap; gap: 6px; padding: 8px; border-top: 1px solid var(--line); }
  form .suggested { width: 100%; margin: 0; }
  textarea { flex: 1; min-width: 100px; font: inherit; font-size: 13.5px; resize: none; field-sizing: content; max-height: 90px; padding: 6px 9px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--ink); }
  form .btn:not(.link) { padding: 5px 9px; font-size: 13px; align-self: end; }
  .match { position: absolute; left: 10px; bottom: calc(100% - 2px); border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--ink); padding: 4px 9px; font-size: 13px; cursor: pointer; box-shadow: 0 4px 12px rgb(0 0 0 / 0.12); }
  kbd { font: inherit; font-size: 11px; color: var(--muted); margin-left: 6px; }
  .pick { padding: 10px 12px; display: grid; gap: 8px; overflow-y: auto; }
  .pick label { display: flex; align-items: center; gap: 7px; }
  .pick .btn { justify-self: start; padding: 5px 12px; font-size: 13px; }
</style>
