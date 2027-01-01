<script lang="ts">
  /** The answer box of one auto-checked part, for a question that also has written parts (SPEC §6.3). Checked when submitted. */
  import type { StructureSpec } from "@intellectify/checker";
  import type { QuestionT } from "$lib/content";
  import type { Key } from "$lib/keypad";
  import { shownOptions } from "$lib/options";
  import { answerHint } from "$lib/practice";
  import ChemField from "./ChemField.svelte";
  import Markdown from "./Markdown.svelte";
  import MathField from "./MathField.svelte";
  import StructurePad from "./StructurePad.svelte";

  let { questionId, part, value = $bindable(""), disabled = false, label, onfocus }: { questionId: string; part: QuestionT["parts"][number]; value?: string; disabled?: boolean; label: string; onfocus?: () => void } = $props();

  const picked = $derived(value ? value.split(",") : []);
  const lines = $derived(value.split("\n"));
  const setLine = (j: number, v: string) => {
    if (part.answer?.type !== "features") return;
    value = part.answer.features.map((_, k) => (k === j ? v.replace(/\n/g, " ") : (lines[k] ?? ""))).join("\n");
  };
  /** The answer lists options in the order of the file, whatever order they were shown or ticked in. */
  const toggle = (id: string, on: boolean) => (value = (part.options ?? []).map((o) => o.id).filter((o) => (o === id ? on : picked.includes(o))).join(","));

  let fields = $state<(MathField | undefined)[]>([]);
  let active = $state(0);
  /** The keypad types into the box last used. */
  export function insert(key: Key) {
    fields[active]?.insert(key);
  }
  const focus = (j: number) => () => {
    active = j;
    onfocus?.();
  };
</script>

{#if part.answer?.type === "mcq" || part.answer?.type === "multi-select"}
  {@const one = part.answer.type === "mcq"}
  <div class="options" role={one ? "radiogroup" : "group"} aria-label={label}>
    {#each shownOptions(questionId, part.options) as o (o.id)}
      <label class="option" class:picked={picked.includes(o.id)}>
        {#if one}
          <input type="radio" name="part-{part.id}" value={o.id} {disabled} checked={picked[0] === o.id} onchange={() => (value = o.id)} />
        {:else}
          <input type="checkbox" value={o.id} {disabled} checked={picked.includes(o.id)} onchange={(e) => toggle(o.id, e.currentTarget.checked)} />
        {/if}
        <Markdown text={o.text} inline />
      </label>
    {/each}
  </div>
{:else if part.answer?.type === "features"}
  <div class="features">
    {#each part.answer.features as f, j (f.id)}
      <div class="feature">
        <span class="flabel">{f.label}</span>
        {#if lines[j] === "none"}
          <span class="none-box">None</span>
        {:else}
          <MathField bind:this={fields[j]} bind:value={() => lines[j] ?? "", (v) => setLine(j, v)} {disabled} label={f.label} onfocus={focus(j)} />
        {/if}
        <label class="none"><input type="checkbox" checked={lines[j] === "none"} {disabled} onchange={(e) => setLine(j, e.currentTarget.checked ? "none" : "")} /> None</label>
      </div>
    {/each}
  </div>
{:else if part.answer?.type === "structure"}
  <StructurePad bind:value spec={part.answer as StructureSpec} {disabled} {label} />
{:else}
  {#if part.answer?.type === "formula" || part.answer?.type === "chemical-equation"}
    <ChemField bind:value equation={part.answer.type === "chemical-equation"} {disabled} {label} {onfocus} />
  {:else}
    <MathField bind:this={fields[0]} bind:value {disabled} {label} onfocus={focus(0)} />
  {/if}
  {#if answerHint(part.answer)}<p class="field-hint">{answerHint(part.answer)}</p>{/if}
{/if}

<style>
  .options { display: flex; flex-direction: column; gap: 6px; }
  .option { display: flex; align-items: center; gap: 10px; border: 1px solid var(--line); border-radius: 8px; padding: 9px 12px; cursor: pointer; }
  .option.picked { border-color: var(--accent); background: var(--accent-soft); }
  .features { display: flex; flex-direction: column; gap: 8px; }
  .feature { display: grid; grid-template-columns: minmax(110px, 30%) 1fr auto; align-items: center; gap: 10px; }
  @media (max-width: 520px) { .feature { grid-template-columns: 1fr auto; } .flabel { grid-column: 1 / -1; } }
  .flabel { font-size: 13px; color: var(--muted); }
  .none { font-size: 13px; display: flex; align-items: center; gap: 4px; color: var(--muted); }
  .none-box { border: 1px dashed var(--line); border-radius: 8px; padding: 8px 12px; font-size: 14px; color: var(--muted); }
  .field-hint { margin: 6px 0 0; font-size: 12px; color: var(--muted); }
</style>
