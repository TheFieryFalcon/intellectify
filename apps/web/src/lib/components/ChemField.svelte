<script lang="ts">
  /** A chemical formula or equation, typed as plain text with a typeset preview (SPEC §7.1). */
  import { onMount, tick } from "svelte";
  import { chemLatex } from "@intellectify/checker";
  import katex from "katex";
  import { answerSignals, BURST, guardPaste } from "$lib/paste";

  let {
    value = $bindable(""),
    equation = false,
    disabled = false,
    label,
    onsubmit,
    onfocus,
  }: { value?: string; equation?: boolean; disabled?: boolean; label: string; onsubmit?: () => void; onfocus?: () => void } = $props();

  let el: HTMLInputElement = $state()!;
  const signals = answerSignals();
  let note = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  onMount(() => {
    const unguard = guardPaste(el, () => {
      if (signals) signals.blocked++;
      note = true;
      clearTimeout(timer);
      timer = setTimeout(() => (note = false), 3500);
    });
    return () => {
      unguard();
      clearTimeout(timer);
    };
  });

  let before = "";
  function changed() {
    if (signals && value.length - before.length >= BURST) signals.bursts++;
    before = value;
  }
  const preview = $derived.by(() => {
    const tex = value.trim() ? chemLatex(value) : null;
    return tex ? katex.renderToString(tex, { throwOnError: false, strict: "ignore" }) : null;
  });

  const STATES = ["(s)", "(l)", "(g)", "(aq)"].map((s) => ({ show: s, put: s, name: `State ${s}` }));
  const CHARGES = [
    { show: "x⁺", put: "^+", name: "Positive charge" },
    { show: "x⁻", put: "^-", name: "Negative charge" },
  ];
  const ARROWS = [
    { show: "→", put: " -> ", name: "Arrow" },
    { show: "⇌", put: " <=> ", name: "Equilibrium arrow" },
    { show: "e⁻", put: "e^-", name: "Electron" },
  ];
  const DOT = [{ show: "·", put: "·", name: "Dot for water of crystallization" }];
  const keys = $derived(equation ? [...CHARGES, ...ARROWS, ...STATES] : [...CHARGES, ...DOT]);

  async function press(put: string) {
    const from = el.selectionStart ?? value.length;
    const to = el.selectionEnd ?? value.length;
    value = value.slice(0, from) + put + value.slice(to);
    before = value;
    await tick();
    el.focus();
    el.setSelectionRange(from + put.length, from + put.length);
  }
  function key(e: KeyboardEvent) {
    if (e.key !== "Enter" || e.isComposing) return;
    e.preventDefault();
    onsubmit?.();
  }
</script>

<input
  bind:this={el}
  bind:value
  class="field"
  type="text"
  aria-label={label}
  {disabled}
  autocomplete="off"
  autocapitalize="off"
  spellcheck="false"
  onfocus={() => onfocus?.()}
  oninput={changed}
  onkeydown={key}
/>
{#if !disabled}
  <div class="keys">
    {#each keys as k (k.name)}
      <button type="button" aria-label={k.name} title={k.name} onmousedown={(e) => e.preventDefault()} onclick={() => press(k.put)}>{k.show}</button>
    {/each}
  </div>
{/if}
{#if preview}<div class="preview">{@html preview}</div>{/if}
{#if note}<p class="paste-note" role="status">Pasting from outside the site is off</p>{/if}

<style>
  .field {
    display: block;
    width: 100%;
    min-height: 44px;
    font: inherit;
    font-size: 18px;
    padding: 6px 10px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--surface);
    color: var(--ink);
  }
  .field:focus { border-color: var(--accent); outline: none; }
  .field:disabled { opacity: 0.7; }
  .keys { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
  .keys button {
    min-width: 40px;
    min-height: 36px;
    padding: 0 8px;
    font: inherit;
    font-size: 15px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--surface);
    color: var(--ink);
    cursor: pointer;
  }
  .keys button:hover { border-color: var(--accent); }
  .preview { margin-top: 8px; font-size: 18px; overflow-x: auto; }
  .paste-note { margin: 4px 0 0; font-size: 12px; color: var(--bad); }
  @media (pointer: coarse) {
    .keys button { min-width: 44px; min-height: 44px; }
  }
</style>
