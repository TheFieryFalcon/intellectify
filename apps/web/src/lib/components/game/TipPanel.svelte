<script lang="ts">
  import { untrack } from "svelte";
  /** A tip: a small panel pointing at what it's about (docs/change-of-state.md §12.2). Closing it is for good. */
  import { seenTips, TIPS, type TipId } from "$lib/game/tips.svelte";
  let { id, find, onmore }: {
    id: TipId;
    /** What it's about, looked up each time because the map moves and lists change. */
    find: () => Element | null;
    /** Opens the manual at an article. */
    onmore: (article: string) => void;
  } = $props();
  const tip = $derived(TIPS[id]);
  let box = $state<HTMLElement | null>(null);
  type Side = "right" | "left" | "below" | "above";
  let at = $state.raw<{ x: number; y: number; side: Side; nub: number } | null>(null);
  function more() {
    // Closing it moves on to the next tip, so its article is taken first.
    const { article } = tip;
    seenTips.close(id);
    onmore(article);
  }
  const GAP = 16;
  const EDGE = 12;

  /** Beside its subject: whichever side has room, and is clear of the order sheet. */
  function place(): typeof at {
    const subject = find();
    const what = subject?.getBoundingClientRect();
    const all = box?.offsetParent?.getBoundingClientRect();
    if (!box || !all || !what?.width) return null;
    const [w, h] = [box.offsetWidth, box.offsetHeight];
    const t = { left: what.left - all.left, right: what.right - all.left, top: what.top - all.top, bottom: what.bottom - all.top };
    const [cx, cy] = [(t.left + t.right) / 2, (t.top + t.bottom) / 2];
    if (cx < 0 || cy < 0 || cx > all.width || cy > all.height) return null;
    const within = (v: number, size: number, max: number) => Math.max(EDGE, Math.min(max - size - EDGE, v));
    const beside = { y: within(cy - 40, h, all.height) };
    const over = { x: within(cx - 40, w, all.width) };
    const spots: { side: Side; x: number; y: number }[] = [
      { side: "right", x: t.right + GAP, ...beside },
      { side: "left", x: t.left - GAP - w, ...beside },
      { side: "below", y: t.bottom + GAP, ...over },
      { side: "above", y: t.top - GAP - h, ...over },
    ];
    // Things in the top bar sit in a row, so a tip goes under them.
    if (t.top < 60) spots.unshift(spots.splice(2, 1)[0]!);
    const sheet = document.querySelector("[data-sheet]")?.getBoundingClientRect();
    const clear = (p: { x: number; y: number }) =>
      p.x >= EDGE && p.y >= EDGE && p.x + w <= all.width - EDGE && p.y + h <= all.height - EDGE &&
      (!sheet || p.x + all.left + w < sheet.left || p.x + all.left > sheet.right || p.y + all.top + h < sheet.top || p.y + all.top > sheet.bottom);
    // One about the map stays over it if it can, so it doesn't cover your turn.
    const map = subject!.closest("main")?.getBoundingClientRect();
    const inside = (p: { x: number }) => !map || (p.x + all.left >= map.left && p.x + all.left + w <= map.right);
    const spot = spots.find((p) => clear(p) && inside(p)) ?? spots.find(clear);
    if (!spot) return null;
    const tall = spot.side === "left" || spot.side === "right";
    return { ...spot, nub: Math.max(16, Math.min((tall ? h : w) - 16, tall ? cy - spot.y : cx - spot.x)) };
  }
  $effect(() => {
    if (at) untrack(() => seenTips.show(id));
  });
  // The map pans and lists grow, so it keeps up with its subject.
  $effect(() => {
    let frame = 0;
    const follow = () => {
      const next = place();
      if (next?.x !== at?.x || next?.y !== at?.y || next?.nub !== at?.nub || next?.side !== at?.side) at = next;
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(frame);
  });
</script>

<div class="popup panel {at?.side ?? ''}" class:away={!at} role="status" aria-label="Tip" bind:this={box} style="left: {at?.x ?? 0}px; top: {at?.y ?? 0}px; --nub: {at?.nub ?? 0}px">
  <i aria-hidden="true"></i>
  <h3>{tip.title}</h3>
  <p>{tip.text}</p>
  <div class="acts"><button class="btn primary" onclick={() => seenTips.close(id)}>Got it</button><button class="btn" onclick={more}>Read more</button></div>
</div>

<style>
  .panel { position: absolute; z-index: 8; width: 290px; padding: 14px 18px 16px; }
  .away { visibility: hidden; }
  h3 { margin: 0 0 4px; font-size: 18px; }
  p { margin: 0 0 12px; }
  .acts { display: flex; align-items: center; gap: 18px; }
  .acts .primary { padding: 5px 14px; }
  /* Points at its subject, with the panel's own edge around it. */
  i { position: absolute; width: 14px; height: 14px; background: var(--region); border: solid var(--bg); border-width: 5px 5px 0 0; box-sizing: content-box; }
  .right i { left: -11px; top: var(--nub); transform: translateY(-50%) rotate(-135deg); }
  .left i { right: -11px; top: var(--nub); transform: translateY(-50%) rotate(45deg); }
  .below i { top: -11px; left: var(--nub); transform: translateX(-50%) rotate(-45deg); }
  .above i { bottom: -11px; left: var(--nub); transform: translateX(-50%) rotate(135deg); }
</style>
