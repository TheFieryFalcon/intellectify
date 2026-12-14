<script lang="ts">
  /**
   * Shift keys for the phone keyboard's 123 tab (SPEC §7.2), shown as a copy of that tab: each key carries
   * its shifted symbol in the corner, and tapping it opens a picker of every keypad key. Saved to the account,
   * so it can be set on any device and works on the phone keyboard.
   */
  import katex from "katex";
  import { NUMERIC_ROWS, SHIFT_SLOTS, choiceName, faceForInsert, faceOf, loadShiftMap, shiftChoices, shiftCommand, slotById, type KeyGroup, type ShiftMap, type ShiftSlot } from "$lib/keypad";
  import type { ProfileStore } from "$lib/profile.svelte";

  let { profile }: { profile: ProfileStore | null } = $props();

  let map = $state<ShiftMap>(loadShiftMap());
  // Once the profile loads, its saved keys (now on this device) win.
  $effect(() => {
    if (profile?.loaded) map = loadShiftMap();
  });
  let note = $state<string | null>(null);
  const tex = (latex: string) => katex.renderToString(latex.replace(/#[0?@]/g, "\\square"), { throwOnError: false, strict: "ignore" });
  const baseFace = (s: ShiftSlot) => tex(s.face ?? s.base);
  /** What Shift types on a key: an editing command's name, or the symbol. */
  const shiftFace = (v: string | null) => (v === null ? "" : shiftCommand(v) ? `<span class="cmd">${shiftCommand(v)!.name}</span>` : tex(faceForInsert(v)));
  const SPECIAL: Record<string, { glyph: string; name: string }> = {
    "@shift": { glyph: "⇧", name: "Shift" },
    "@backspace": { glyph: "⌫", name: "Backspace" },
    "@left": { glyph: "←", name: "Left" },
    "@right": { glyph: "→", name: "Right" },
    "@action": { glyph: "⏎", name: "Enter" },
  };

  let dialog = $state<HTMLDialogElement>();
  let editing = $state<ShiftSlot | null>(null);
  /** The picker's keys, rendered on first open. */
  let picks = $state<(KeyGroup & { html: string[] })[] | null>(null);
  function open(s: ShiftSlot) {
    editing = s;
    picks ??= shiftChoices().map((g) => ({ ...g, html: g.keys.map((key) => (shiftCommand(key.insert) ? "" : tex(faceOf(key)))) }));
    dialog?.showModal();
  }

  async function save(next: ShiftMap) {
    map = next;
    note = null;
    try {
      await profile?.setShiftKeys(map);
      note = "Saved";
    } catch {
      note = "Couldn't save. Try again.";
    }
  }
  function choose(value: string | null) {
    if (!editing) return;
    dialog?.close();
    void save({ ...map, [editing.id]: value });
  }
  const reset = () => save(Object.fromEntries(SHIFT_SLOTS.map((s) => [s.id, s.defaultShift])));
  const changed = $derived(SHIFT_SLOTS.some((s) => map[s.id] !== s.defaultShift));
</script>

<section class="card">
  <h2>Shift keys</h2>
  <p class="muted small">Mobile only</p>
  <div class="pad" role="group" aria-label="123 keyboard">
    {#each NUMERIC_ROWS as row, r (r)}
      {#each row as id, c (`${r}.${c}`)}
        {#if id === "|"}
          <span class="gap"></span>
        {:else if SPECIAL[id]}
          <span class="key fixed" class:wide={id === "@shift"} aria-hidden="true" title={SPECIAL[id]!.name}>{SPECIAL[id]!.glyph}</span>
        {:else}
          {@const s = slotById(id)!}
          <button type="button" class="key" class:custom={map[s.id] !== s.defaultShift} onclick={() => open(s)} aria-label="{s.name}: Shift types {map[s.id] === null ? 'the same key' : (choiceName(map[s.id]!) ?? 'a symbol')}">
            <span class="shift" aria-hidden="true">{@html shiftFace(map[s.id] ?? null)}</span>
            <span class="face" aria-hidden="true">{@html baseFace(s)}</span>
          </button>
        {/if}
      {/each}
    {/each}
  </div>
  <div class="foot">
    {#if changed}<button type="button" class="btn link" onclick={reset}>Reset to defaults</button>{/if}
    {#if note}<span class="note" role="status">{note}</span>{/if}
  </div>
</section>

<!-- A tap on the backdrop closes the picker; Escape closes it from the keyboard. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={dialog} class="sheet" aria-labelledby="shift-title" onclick={(e) => e.target === dialog && dialog?.close()} onclose={() => (editing = null)}>
  {#if editing}
    {@const s = editing}
    <header>
      <h3 id="shift-title">Shift on <span class="title-face">{@html baseFace(s)}</span></h3>
      <button type="button" class="btn link" onclick={() => dialog?.close()}>Close</button>
    </header>
    <div class="quick">
      {#if s.defaultShift !== null}
        <button type="button" class="pick text" class:on={map[s.id] === s.defaultShift} onclick={() => choose(s.defaultShift)}>Default <span class="inline">{@html shiftFace(s.defaultShift)}</span></button>
      {/if}
      <button type="button" class="pick text" class:on={map[s.id] === null} onclick={() => choose(null)}>Same key</button>
    </div>
    <div class="groups">
      {#each picks ?? [] as g (g.name)}
        <h4>{g.name}</h4>
        <div class="choices" class:words={g.name === "Editing"}>
          {#each g.keys as key, j (key.insert)}
            <button type="button" class="pick" class:text={!g.html[j]} class:on={map[s.id] === key.insert} title={key.name} aria-label={key.name} onclick={() => choose(key.insert)}>
              {#if g.html[j]}{@html g.html[j]}{:else}{key.name}{/if}
            </button>
          {/each}
        </div>
      {/each}
    </div>
  {/if}
</dialog>

<style>
  .card { margin-top: 16px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 22px; display: flex; flex-direction: column; gap: 12px; }
  h2 { margin: 0; font-family: var(--font-body); font-size: 15px; font-weight: 600; }
  .small { font-size: 13px; margin: -4px 0 0; }
  /* The 123 tab: 9 keys a row in three blocks (2, 4, 3), as on the phone keyboard. */
  /* Phone-keyboard width, even on a computer, so it reads as the keyboard it sets. */
  .pad { max-width: 440px; display: grid; grid-template-columns: repeat(2, 1fr) 6px repeat(4, 1fr) 6px repeat(3, 1fr); gap: 5px; padding: 8px; border-radius: 10px; background: var(--region); }
  .key { position: relative; display: flex; align-items: center; justify-content: center; min-width: 0; height: 46px; padding: 0; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--ink); font-size: 15px; cursor: pointer; overflow: hidden; }
  .key:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
  .key.custom { border-color: var(--accent); }
  .key.wide { grid-column: span 2; }
  .key.fixed { background: transparent; color: var(--muted); cursor: default; font-size: 17px; }
  .face { padding-top: 8px; }
  .face :global(.katex) { font-size: 1em; }
  .shift { position: absolute; top: 2px; right: 3px; left: 3px; text-align: right; font-size: 9px; line-height: 1; color: var(--accent); white-space: nowrap; overflow: hidden; }
  .shift :global(.katex) { font-size: 1em; }
  .gap { width: 6px; }
  :global(.cmd) { font-size: 9px; font-family: inherit; }
  .foot { display: flex; align-items: center; gap: 12px; min-height: 20px; }
  .note { font-size: 12px; color: var(--good); }

  .sheet { width: min(480px, calc(100vw - 16px)); max-height: min(80vh, 640px); box-sizing: border-box; border: 1px solid var(--line); border-radius: 14px; padding: 0; background: var(--surface); color: var(--ink); box-shadow: 0 16px 48px rgb(0 0 0 / 0.25); }
  .sheet[open] { display: flex; flex-direction: column; }
  .sheet::backdrop { background: rgb(15 20 30 / 0.45); }
  header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 16px 8px; }
  h3 { margin: 0; font-size: 16px; display: flex; align-items: center; gap: 8px; }
  .title-face { display: inline-flex; min-width: 28px; height: 28px; align-items: center; justify-content: center; border: 1px solid var(--line); border-radius: 6px; background: var(--region); padding: 0 6px; }
  .quick { display: flex; gap: 8px; padding: 0 16px 10px; border-bottom: 1px solid var(--line); }
  .groups { overflow-y: auto; padding: 4px 16px 16px; }
  h4 { margin: 12px 0 6px; font-size: 12px; font-weight: 600; color: var(--muted); }
  .choices { display: grid; grid-template-columns: repeat(auto-fill, minmax(48px, 1fr)); gap: 5px; }
  .choices.words { grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); }
  .pick { min-height: 42px; min-width: 0; padding: 4px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--ink); font-size: 14px; cursor: pointer; overflow: hidden; }
  .pick.text { font-size: 13px; padding: 4px 10px; }
  .pick.on { border-color: var(--accent); background: var(--accent-soft); }
  .inline { color: var(--accent); margin-left: 4px; }
  .inline :global(.katex) { font-size: 1em; }
</style>
